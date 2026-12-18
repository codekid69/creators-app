"use client";

import { useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AuthCard } from "@/components/auth/auth-card";
import { AuthLayout } from "@/components/auth/auth-layout";
import { Button } from "@/components/ui/button";
import { usePendingAction } from "@/components/ui/use-pending-action";
import { useExitPresence } from "@/components/ui/use-presence";
import { cn } from "@/lib/cn";
import { isUsernameTaken } from "@/lib/demo";
import { AvatarPicker } from "./avatar-picker";
import { CropPhotoDialog } from "./crop-photo-dialog";
import { ProfileField } from "./profile-field";
import {
  ACCEPTED_PHOTO_TYPES,
  initialProfile,
  isAcceptedPhoto,
  type ProfileState,
  type ProfileValues,
} from "./profile-state";
import { UploadFailedDialog } from "./upload-failed-dialog";
import { UsernameTaken } from "./username-taken";

/** Card top in px: fixed so error lines grow the card downwards, raised while a dialog is open. */
const CARD_TOP = 222;
const CARD_TOP_BEHIND_DIALOG = 200;

type ProfileFormProps = {
  initialState?: ProfileState;
};

export function ProfileForm({ initialState }: ProfileFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const photoErrorId = useId();
  const usernameErrorId = useId();
  const [values, setValues] = useState<ProfileValues>(() => initialProfile(initialState));
  const { firstName, lastName, username, photo, photoError, usernameTaken, dialog } = values;

  const complete = Boolean(firstName.trim() && lastName.trim() && username.trim());
  const submit = usePendingAction();
  // A closed photo dialog stays on screen while it scales back out.
  const { present: shownDialog, closing: dialogClosing } = useExitPresence(dialog);

  function update(patch: Partial<ProfileValues>) {
    setValues((current) => ({ ...current, ...patch }));
  }

  function closeDialog() {
    if (dialog?.kind === "crop" && dialog.src.startsWith("blob:")) URL.revokeObjectURL(dialog.src);
    update({ dialog: null });
  }

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!isAcceptedPhoto(file)) {
      update({ photoError: "file-too-large" });
      return;
    }
    update({ photoError: null, dialog: { kind: "crop", src: URL.createObjectURL(file) } });
  }

  function handleUploadFailed() {
    closeDialog();
    update({ dialog: { kind: "upload-failed" } });
  }

  function handleRetry() {
    update({ dialog: null });
    fileInputRef.current?.click();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const taken = isUsernameTaken(username);
    // A missing photo is caught on the spot; a taken username is the server's answer, so it waits.
    if (!taken && !photo) {
      update({ photoError: "photo-required" });
      return;
    }
    submit.run(() => {
      if (taken) {
        update({ usernameTaken: true });
        submit.reset();
      } else {
        router.push("/onboarding/website");
      }
    });
  }

  return (
    <AuthLayout
      tone={dialog ? "dialog" : "dim"}
      top={dialog ? CARD_TOP_BEHIND_DIALOG : CARD_TOP}
    >
      <AuthCard
        size="sm"
        aria-labelledby="profile-title"
        className="rounded-[20px] pt-[46px] pb-12"
      >
        <h1
          id="profile-title"
          className="text-center text-[30px] leading-9 font-bold tracking-[-0.01em] text-ink"
        >
          Complete your profile
        </h1>
        <p className="mt-[23px] text-center text-[14px] leading-5 text-ink-secondary">
          This is how fans will see you.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <AvatarPicker
            photo={photo}
            error={photoError}
            errorId={photoErrorId}
            onPick={() => fileInputRef.current?.click()}
          />
          <input
            ref={fileInputRef}
            type="file"
            accept={ACCEPTED_PHOTO_TYPES.join(",")}
            onChange={handleFile}
            tabIndex={-1}
            aria-hidden
            className="sr-only"
          />

          <div className="mt-6 grid grid-cols-2 gap-3">
            <ProfileField
              label="First Name"
              placeholder="First name"
              autoComplete="given-name"
              value={firstName}
              onChange={(event) => update({ firstName: event.target.value })}
            />
            <ProfileField
              label="Last Name"
              placeholder="Last name"
              autoComplete="family-name"
              value={lastName}
              onChange={(event) => update({ lastName: event.target.value })}
            />
          </div>

          <ProfileField
            label="Username"
            placeholder="Choose a username"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            value={username}
            onChange={(event) => update({ username: event.target.value, usernameTaken: false })}
            invalid={usernameTaken}
            aria-describedby={usernameTaken ? usernameErrorId : undefined}
            className="mt-6"
          />
          {usernameTaken && (
            <UsernameTaken
              id={usernameErrorId}
              username={username}
              lastName={lastName}
              onPick={(suggestion) => update({ username: suggestion, usernameTaken: false })}
            />
          )}

          <p className="mt-6 text-center text-[12px] leading-4 text-ink-tertiary">
            creators.app/{username.trim() || "username"}
          </p>

          <Button
            type="submit"
            size="lg"
            fullWidth
            disabled={!complete || photoError !== null}
            loading={submit.pending}
            loadingLabel="Saving profile…"
            className={cn(
              "mt-[23px] font-medium",
              photoError && "disabled:bg-ink-muted disabled:text-white",
              photo && complete && "bg-[#592eff] hover:bg-[#4a22e6]",
            )}
          >
            Continue
          </Button>
        </form>
      </AuthCard>

      {shownDialog?.kind === "crop" && (
        <CropPhotoDialog
          src={shownDialog.src}
          closing={dialogClosing}
          onCancel={closeDialog}
          onSave={(saved) => {
            closeDialog();
            update({ photo: saved, photoError: null });
          }}
          onError={handleUploadFailed}
        />
      )}
      {shownDialog?.kind === "upload-failed" && (
        <UploadFailedDialog closing={dialogClosing} onCancel={closeDialog} onRetry={handleRetry} />
      )}
    </AuthLayout>
  );
}
