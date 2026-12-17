import FormInput from '../FormInput'

function ProfileForm({
    form,
    isGoogleAccount,
    isSaving,
    saveStatus,
    saveError,
    onChange,
    onSave,
    emailChanged,
    currentPassword,
    onCurrentPasswordChange,
    hasLocalPassword,
}) {
    return (
        <div className="flex flex-col gap-4 max-w-sm">
            <FormInput
                label="Name"
                name="name"
                value={form.name}
                onChange={onChange}
                disabled={isSaving}
            />

            <FormInput
                label="Last name"
                name="last_name"
                value={form.last_name}
                onChange={onChange}
                disabled={isSaving}
            />

            <div className="flex flex-col gap-1">
                <FormInput
                    label="Email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    disabled={isSaving || isGoogleAccount}
                />

                {isGoogleAccount && (
                    <p className="text-xs text-gray-500">
                        Your email address is managed by Google.
                    </p>
                )}
            </div>

            {emailChanged && !isGoogleAccount && hasLocalPassword && (
                <div className="flex flex-col gap-2">
                    <FormInput
                        label="Current password"
                        name="current_password"
                        type="password"
                        value={currentPassword}
                        onChange={(e) => onCurrentPasswordChange(e.target.value)}
                        disabled={isSaving}
                        required
                    />

                    <p className="text-sm text-amber-700">
                        Changing your email address will sign you out of all
                        active sessions. You will need to verify your new
                        email address before signing in again.
                    </p>
                </div>
            )}

            <button
                type="button"
                onClick={onSave}
                disabled={isSaving}
                className="rounded-lg border border-black bg-black text-white text-sm font-medium py-2 hover:cursor-pointer focus:outline-none disabled:opacity-60"
            >
                {isSaving ? 'Saving...' : 'Save'}
            </button>

            {saveStatus === 'success' && (
                <p className="text-sm">
                    Changes saved successfully
                </p>
            )}

            {saveError && (
                <p className="text-sm text-red">
                    {saveError}
                </p>
            )}
        </div>
    )
}

export default ProfileForm