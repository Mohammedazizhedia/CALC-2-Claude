package com.mohammed.calculator;

import android.speech.tts.TextToSpeech;
import java.util.Locale;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "CalcTextToSpeech")
public class CalcTextToSpeechPlugin extends Plugin {
    private TextToSpeech engine;
    private boolean ready = false;

    @Override
    public void load() {
        engine = new TextToSpeech(getContext(), status -> ready = status == TextToSpeech.SUCCESS);
    }

    @PluginMethod
    public void speak(PluginCall call) {
        String text = call.getString("text", "");
        String language = call.getString("language", "ar-EG");
        if (text == null || text.trim().isEmpty()) {
            call.reject("There is no result text to read");
            return;
        }
        if (engine == null || !ready) {
            call.reject("Android text-to-speech engine is not ready");
            return;
        }
        Locale locale = Locale.forLanguageTag(language);
        int availability = engine.setLanguage(locale);
        if (availability == TextToSpeech.LANG_MISSING_DATA || availability == TextToSpeech.LANG_NOT_SUPPORTED) {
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

    @PluginMethod
    public void stop(PluginCall call) {
        if (engine != null) engine.stop();
        call.resolve();
    }

    @Override
    protected void handleOnDestroy() {
        if (engine != null) {
            engine.stop();
            engine.shutdown();
            engine = null;
        }
        super.handleOnDestroy();
    }
}
