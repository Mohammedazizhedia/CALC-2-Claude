package com.mohammed.calculator;

import android.Manifest;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import java.util.ArrayList;
import java.util.Arrays;

@CapacitorPlugin(
    name = "BilingualSpeechRecognition",
    permissions = {@Permission(alias = "microphone", strings = {Manifest.permission.RECORD_AUDIO})}
)
public class BilingualSpeechRecognitionPlugin extends Plugin {
    private SpeechRecognizer recognizer;
    private PluginCall activeCall;
    private String detectedLanguage = "";
    private int localeAttempt = 0;
    private final String[] fallbackLocales = new String[]{"ar-EG", "en-US"};
    private final ArrayList<String> collectedMatches = new ArrayList<>();

    @PluginMethod
    public void start(PluginCall call) {
        if (!SpeechRecognizer.isRecognitionAvailable(getContext())) {
            call.reject("Speech recognition service is unavailable");
            return;
        }
        if (getPermissionState("microphone") != com.getcapacitor.PermissionState.GRANTED) {
            call.reject("Microphone permission is not granted");
            return;
        }
        getActivity().runOnUiThread(() -> {
            stopRecognizer();
            activeCall = call;
            detectedLanguage = "";
            localeAttempt = 0;
            collectedMatches.clear();
            launchRecognitionAttempt();
        });
    }

    private void launchRecognitionAttempt() {
        stopRecognizer();
        try {
            recognizer = SpeechRecognizer.createSpeechRecognizer(getContext());
            recognizer.setRecognitionListener(new RecognitionListener() {
                @Override public void onReadyForSpeech(Bundle params) {}
                @Override public void onBeginningOfSpeech() {}
                @Override public void onRmsChanged(float rmsdB) {}
                @Override public void onBufferReceived(byte[] buffer) {}
                @Override public void onEndOfSpeech() {}
                @Override public void onPartialResults(Bundle partialResults) {
                    ArrayList<String> partial = partialResults == null ? null :
                        partialResults.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                    if (partial != null && !partial.isEmpty() && partial.get(0) != null) {
                        JSObject event = new JSObject();
                        event.put("transcript", partial.get(0));
                        event.put("language", detectedLanguage);
                        notifyListeners("partialResult", event);
                    }
                }
                @Override public void onEvent(int eventType, Bundle params) {}
                @Override public void onLanguageDetection(Bundle results) {
                    if (results != null) {
                        String language = results.getString(SpeechRecognizer.DETECTED_LANGUAGE, "");
                        if (language != null && !language.isEmpty()) detectedLanguage = language;
                    }
                }
                @Override public void onError(int error) {
                    int maxAttempts = Build.VERSION.SDK_INT >= 34 ? fallbackLocales.length + 1 : fallbackLocales.length;
                    if (localeAttempt + 1 < maxAttempts
                        && (error == SpeechRecognizer.ERROR_NO_MATCH
                            || error == SpeechRecognizer.ERROR_LANGUAGE_NOT_SUPPORTED
                            || error == SpeechRecognizer.ERROR_LANGUAGE_UNAVAILABLE
                            || error == SpeechRecognizer.ERROR_NETWORK
                            || error == SpeechRecognizer.ERROR_NETWORK_TIMEOUT)) {
                        localeAttempt++;
                        launchRecognitionAttempt();
                        return;
                    }
                    finishRecognition(error);
                }
                @Override public void onResults(Bundle results) {
                    ArrayList<String> matches = results == null ? null :
                        results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                    if (matches != null) for (String match : matches) {
                        if (match != null && !match.trim().isEmpty() && !collectedMatches.contains(match)) collectedMatches.add(match);
                    }
                    if (!collectedMatches.isEmpty()) {
                        finishRecognition(0);
                        return;
                    }
                    int maxAttempts = Build.VERSION.SDK_INT >= 34 ? fallbackLocales.length + 1 : fallbackLocales.length;
                    if (localeAttempt + 1 < maxAttempts) {
                        localeAttempt++;
                        launchRecognitionAttempt();
                        return;
                    }
                    finishRecognition(0);
                }
            });

            Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
            intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
            intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
            intent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
            if (Build.VERSION.SDK_INT >= 34 && localeAttempt == 0) {
                intent.putExtra(RecognizerIntent.EXTRA_ENABLE_LANGUAGE_DETECTION, true);
                intent.putExtra(RecognizerIntent.EXTRA_ENABLE_LANGUAGE_SWITCH, RecognizerIntent.LANGUAGE_SWITCH_BALANCED);
                intent.putStringArrayListExtra(
                    RecognizerIntent.EXTRA_LANGUAGE_SWITCH_ALLOWED_LANGUAGES,
                    new ArrayList<>(Arrays.asList("ar-EG", "en-US"))
                );
            } else {
                int localeIndex = Build.VERSION.SDK_INT >= 34 ? localeAttempt - 1 : localeAttempt;
                intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, fallbackLocales[Math.max(0, localeIndex)]);
            }
            recognizer.startListening(intent);
        } catch (Exception error) {
            finishRecognition(-1);
        }
    }

    private void finishRecognition(int error) {
        PluginCall pending = activeCall;
        activeCall = null;
        stopRecognizer();
        if (pending == null) return;
        if (!collectedMatches.isEmpty()) {
            JSArray list = new JSArray();
            for (String match : collectedMatches) list.put(match);
            JSObject response = new JSObject();
            response.put("matches", list);
            response.put("language", detectedLanguage);
            pending.resolve(response);
        } else {
            pending.reject("Speech recognition failed (" + error + ")");
        }
    }

    @PluginMethod
    public void stop(PluginCall call) {
        stopRecognizer();
        activeCall = null;
        call.resolve();
    }

    private void stopRecognizer() {
        if (recognizer != null) {
            try { recognizer.cancel(); } catch (Exception ignored) {}
            try { recognizer.destroy(); } catch (Exception ignored) {}
            recognizer = null;
        }
    }

    @Override
    protected void handleOnDestroy() {
        activeCall = null;
        stopRecognizer();
        super.handleOnDestroy();
    }
}
