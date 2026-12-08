# Install SAGE as an Android testing app

This builds a real Android APK from the existing `practice-phone/` simulator, **without publishing to Google Play**. It does not change the browser demo or give the simulator access to actual calls, photos, or messages.

## Get an APK without Android Studio

1. Open **Actions** in this GitHub repository. Select **SAGE Android test APK**.
2. Select **Run workflow** (choose `main` after the pull request is merged), or open the successful build on the pull request.
3. At the bottom of the successful run, download the **SAGE-Android-test-...** artifact (a ZIP).
4. Extract `app-debug.apk` and transfer it to your Android phone (or download and unzip on the phone).
5. Tap the APK, allow **Install unknown apps** for your browser/files app if prompted, then install. Open **SAGE Practice** from your apps.

The APK includes local HTML, CSS, JavaScript, and lessons: it does not need Python, a local web server, or a constant internet connection. Android 7+ is supported by Capacitor 8; an updated Android System WebView is recommended.

## Receiving new versions (important)

After changes to SAGE, a new Actions build provides another APK. **Android only installs it as an update over an existing copy when it has the same package ID and signing key.** The package ID is `org.sageapp.practice`. The workflow automatically increases Android `versionCode`.

By default, GitHub's temporary debug signing key is regenerated for each runner. **Those unsigned-for-distribution test builds are disposable: a future build might require uninstalling the previous one, which deletes its locally saved lesson progress.** To let people update without uninstalling, the repository owner should configure the four GitHub Actions secrets below before distributing the APK to testers.

| GitHub Actions secret | Value |
| --- | --- |
| `SAGE_TEST_KEYSTORE_BASE64` | Base64 contents of the persistent test keystore |
| `SAGE_TEST_STORE_PASSWORD` | Password used to create the keystore |
| `SAGE_TEST_KEY_ALIAS` | Alias used to create the key |
| `SAGE_TEST_KEY_PASSWORD` | Password for that key |

Create the test keystore **once** on a trusted computer using `keytool` (JDK 21 recommended):

```bash
keytool -genkeypair -v -keystore sage-test-signing.jks -storetype PKCS12 -alias sage-test -keyalg RSA -keysize 3072 -validity 3650 -dname "CN=SAGE Test Builds"
base64 -w0 sage-test-signing.jks
```

Use the keystore password for the store secret, `sage-test` for the alias, and the key password you entered for the key secret. Add each secret under **Settings → Secrets and variables → Actions**. Keep the `.jks` and passwords in a safe private place; never commit them. **All testers should install an APK built after these secrets are configured.** Future APKs can then be installed directly over the old copy, retaining app data. This is manual in-place updating, not silent auto-update or automatic release notifications.

**For automatic update alerts and easy tester distribution later**, consider Firebase App Distribution (which requires Firebase project access) or a separate authenticated tester-download service. Neither is configured by this branch.

## Build from your own computer

Install Node 22+, Java 21, Android Studio and SDK. Then from the repository root:

```bash
npm install
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

Your APK is at `android/app/build/outputs/apk/debug/app-debug.apk`. For repeated local builds, Android Studio's debug keystore is usually persistent on that computer.

## Current scope

This wraps only the existing Practice Phone. It does not add SAGE user accounts, lesson approval, instructor dashboard, remote sync, or real phone integrations. Real-device testing is still needed for touch, small screens, safe areas, and preserving local progress. Android package builds in CI are a compile check, not a substitute for device testing.
