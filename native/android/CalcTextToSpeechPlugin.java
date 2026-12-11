package com.mohammed.calculator;

import android.media.AudioAttributes;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import java.util.Locale;
import java.util.Set;
import java.util.concurrent.atomic.AtomicInteger;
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
    private final AtomicInteger utteranceSequence = new AtomicInteger(0);
    private PluginCall activeCall;
    private String activeUtteranceId;

    @Override
    public void load() {
        engine = new TextToSpeech(getContext(), status -> mainHandler.post(() -> {
            ready = status == TextToSpeech.SUCCESS;
            if (!ready) {
                initFailure = "Android text-to-speech initialization failed";
                rejectActive(initFailure);
                return;
            }
            engine.setAudioAttributes(new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_ASSISTANCE_ACCESSIBILITY)
                .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                .build());
            engine.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String utteranceId) {}
                @Override public void onDone(String utteranceId) {
                    mainHandler.post(() -> completeUtterance(utteranceId, null));
                }
                @Override public void onError(String utteranceId) {
                    mainHandler.post(() -> completeUtterance(utteranceId, "Android speech synthesis failed"));
                }
            });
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
            call.reject("Android text-to-speech engine is still initializing; try again shortly");
            return;
        }
        speakNow(call, text);
    }

    private void speakNow(PluginCall call, String text) {
        String language = call.getString("language", "ar-EG");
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

        Voice preferred = null;
        Set<Voice> voices = engine.getVoices();
        if (voices != null) {
            for (Voice voice : voices) {
                if (voice == null || voice.getLocale() == null) continue;
                Locale voiceLocale = voice.getLocale();
                if (!voiceLocale.getLanguage().equalsIgnoreCase(locale.getLanguage())) continue;
                if (preferred == null
                    || (preferred.isNetworkConnectionRequired() && !voice.isNetworkConnectionRequired())
                    || (preferred.getQuality() < voice.getQuality() && !voice.isNetworkConnectionRequired())) {
                    preferred = voice;
                }
            }
        }
        if (preferred != null) engine.setVoice(preferred);

        engine.stop();
        resolveActive();
        engine.setSpeechRate(0.92f);
        engine.setPitch(1.0f);
        String utteranceId = "calc-result-" + utteranceSequence.incrementAndGet();
        activeCall = call;
        activeUtteranceId = utteranceId;
        int result = engine.speak(text.trim(), TextToSpeech.QUEUE_FLUSH, null, utteranceId);
        if (result == TextToSpeech.ERROR) {
            activeCall = null;
            activeUtteranceId = null;
            call.reject("Android could not start speech output");
        }
    }

    private void completeUtterance(String utteranceId, String error) {
        if (activeCall == null || !utteranceId.equals(activeUtteranceId)) return;
        PluginCall call = activeCall;
        activeCall = null;
        activeUtteranceId = null;
        if (error == null) call.resolve();
        else call.reject(error);
    }

    private void resolveActive() {
        if (activeCall != null) activeCall.resolve();
        activeCall = null;
        activeUtteranceId = null;
    }

    private void rejectActive(String message) {
        if (activeCall != null) activeCall.reject(message);
        activeCall = null;
        activeUtteranceId = null;
    }

    @PluginMethod
    public void stop(PluginCall call) {
        if (engine != null) engine.stop();
        resolveActive();
        call.resolve();
    }

    @Override
    protected void handleOnDestroy() {
        rejectActive("CALC is closing");
        if (engine != null) {
            engine.stop();
            engine.shutdown();
            engine = null;
        }
        super.handleOnDestroy();
    }
}
