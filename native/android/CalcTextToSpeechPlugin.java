package com.mohammed.calculator;

import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import java.util.ArrayList;
import java.util.Locale;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "CalcTextToSpeech")
public class CalcTextToSpeechPlugin extends Plugin {
    private TextToSpeech engine;
    private boolean ready = false;
    private String initFailure = null;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private final ArrayList<PluginCall> waitingCalls = new ArrayList<>();

    @Override
    public void load() {
        engine = new TextToSpeech(getContext(), status -> mainHandler.post(() -> {
            ready = status == TextToSpeech.SUCCESS;
            if (!ready) {
                initFailure = "Android text-to-speech initialization failed";
                rejectWaiting(initFailure);
                return;
            }
            ArrayList<PluginCall> pending = new ArrayList<>(waitingCalls);
            waitingCalls.clear();
            for (PluginCall call : pending) speakNow(call);
        }));
    }

    @PluginMethod
    public void speak(PluginCall call) {
        String text = call.getString("text", "");
        if (text == null || text.trim().isEmpty()) {
            call.reject("There is no result text to read");
            return;
        }
        if (engine == null) {
            call.reject("Android text-to-speech engine is unavailable");
            return;
        }
        if (initFailure != null) {
            call.reject(initFailure);
            return;
        }
        if (!ready) {
            if (waitingCalls.size() >= 3) {
                call.reject("Text-to-speech is still initializing; try again shortly");
                return;
            }
            waitingCalls.add(call);
            mainHandler.postDelayed(() -> {
                if (waitingCalls.remove(call)) {
                    call.reject("Android text-to-speech initialization timed out");
                }
            }, 5000);
            return;
        }
        speakNow(call);
    }

    private void speakNow(PluginCall call) {
        if (engine == null || !ready) {
            call.reject("Android text-to-speech engine is not ready");
            return;
        }
        String text = call.getString("text", "");
        String language = call.getString("language", "ar-EG");
        if (text == null || text.trim().isEmpty()) {
            call.reject("There is no result text to read");
            return;
        }
        Locale locale = Locale.forLanguageTag(language);
        int availability = engine.isLanguageAvailable(locale);
        if (availability == TextToSpeech.LANG_MISSING_DATA || availability == TextToSpeech.LANG_NOT_SUPPORTED) {
            call.reject("The selected language voice is not installed: " + language);
            return;
        }
        int selected = engine.setLanguage(locale);
        if (selected == TextToSpeech.LANG_MISSING_DATA || selected == TextToSpeech.LANG_NOT_SUPPORTED) {
            call.reject("The selected language voice is not installed: " + language);
            return;
        }
        engine.setSpeechRate(1.0f);
        engine.setPitch(1.0f);
        int result = engine.speak(text, TextToSpeech.QUEUE_FLUSH, null, "calc-result");
        if (result == TextToSpeech.ERROR) {
            call.reject("Android could not start speech output");
        } else {
            call.resolve();
        }
    }

    private void rejectWaiting(String message) {
        ArrayList<PluginCall> pending = new ArrayList<>(waitingCalls);
        waitingCalls.clear();
        for (PluginCall call : pending) call.reject(message);
    }

    @PluginMethod
    public void stop(PluginCall call) {
        waitingCalls.clear();
        if (engine != null) engine.stop();
        call.resolve();
    }

    @Override
    protected void handleOnDestroy() {
        rejectWaiting("Calculator is closing");
        if (engine != null) {
            engine.stop();
            engine.shutdown();
            engine = null;
        }
        super.handleOnDestroy();
    }
}
