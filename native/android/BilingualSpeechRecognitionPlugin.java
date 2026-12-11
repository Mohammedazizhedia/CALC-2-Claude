package com.mohammed.calculator;

import android.Manifest;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.util.Log;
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
    private static final String TAG = "CalcBilingualSpeech";
    private SpeechRecognizer recognizer;
    private PluginCall activeCall;
    private String detectedLanguage = "";

    @PluginMethod
    public void start(PluginCall call) {
        if (Build.VERSION.SDK_INT < 34) {
            call.reject("Automatic Arabic/English language detection requires Android 14 or newer");
            return;
        }
        if (!SpeechRecognizer.isRecognitionAvailable(getContext())) {
            call.reject("Speech recognition service is unavailable");
            return;
        }
        if (getPermissionState("microphone") != com.getcapacitor.PermissionState.GRANTED) {
            call.reject("Microphone permission is not granted");
            return;
        }
        getActivity().runOnUiThread(() -> beginRecognition(call));
    }

    private void beginRecognition(PluginCall call) {
        stopRecognizer();
        activeCall = call;
        detectedLanguage = "";
        try {
            recognizer = SpeechRecognizer.createSpeechRecognizer(getContext());
            recognizer.setRecognitionListener(new RecognitionListener() {
                @Override public void onReadyForSpeech(Bundle params) {}
                @Override public void onBeginningOfSpeech() {}
                @Override public void onRmsChanged(float rmsdB) {}
                @Override public void onBufferReceived(byte[] buffer) {}
                @Override public void onEndOfSpeech() {}
                @Override public void onError(int error) {
                    PluginCall pending = activeCall;
                    activeCall = null;
                    stopRecognizer();
                    if (pending != null) pending.reject("Speech recognition failed (" + error + ")");
                }
                @Override public void onResults(Bundle results) {
                    PluginCall pending = activeCall;
                    activeCall = null;
                    ArrayList<String> matches = results == null ? null :
                        results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                    JSArray list = new JSArray();
                    if (matches != null) for (String match : matches) list.put(match);
                    JSObject response = new JSObject();
                    response.put("matches", list);
                    response.put("language", detectedLanguage);
                    stopRecognizer();
                    if (pending != null) pending.resolve(response);
                }
                @Override public void onPartialResults(Bundle partialResults) {}
                @Override public void onEvent(int eventType, Bundle params) {}
                @Override public void onLanguageDetection(Bundle results) {
                    if (results != null) {
                        String language = results.getString(SpeechRecognizer.DETECTED_LANGUAGE, "");
                        if (language != null && !language.isEmpty()) detectedLanguage = language;
                    }
                }
            });

            Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
            intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
            intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
            intent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, false);
            intent.putExtra(RecognizerIntent.EXTRA_ENABLE_LANGUAGE_DETECTION, true);
            intent.putExtra(RecognizerIntent.EXTRA_ENABLE_LANGUAGE_SWITCH, SpeechRecognizer.LANGUAGE_SWITCH_BALANCED);
            intent.putStringArrayListExtra(
                RecognizerIntent.EXTRA_LANGUAGE_DETECTION_ALLOWED_LANGUAGES,
                new ArrayList<>(Arrays.asList("ar-EG", "en-US"))
            );
            recognizer.startListening(intent);
        } catch (Exception error) {
            stopRecognizer();
            PluginCall pending = activeCall;
            activeCall = null;
            if (pending != null) pending.reject("Unable to start bilingual speech recognition", error);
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
