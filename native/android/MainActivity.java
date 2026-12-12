package com.mohammed.calculator;

import android.os.Bundle;
import android.os.Build;
import android.view.WindowManager;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(BilingualSpeechRecognitionPlugin.class);
        registerPlugin(CalcTextToSpeechPlugin.class);
        registerPlugin(CalcHapticsPlugin.class);
        super.onCreate(savedInstanceState);

        // Allow the calculator Activity to be shown and used over the secure keyguard
        // when explicitly launched by the user's Quick Settings tile. Do NOT dismiss
        // the keyguard: the device remains locked when the user leaves the calculator.
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
            setShowWhenLocked(true);
            setTurnScreenOn(true);
        } else {
            getWindow().addFlags(
                WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED
                    | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
            );
        }

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (getBridge() == null || getBridge().getWebView() == null) {
                    setEnabled(false);
                    getOnBackPressedDispatcher().onBackPressed();
                    return;
                }
                getBridge().getWebView().evaluateJavascript(
                    "(function(){return window.calcHandleBack ? window.calcHandleBack() : false})()",
                    value -> {
                        if (!"true".equals(value)) {
                            setEnabled(false);
                            getOnBackPressedDispatcher().onBackPressed();
                        }
                    }
                );
            }
        });
    }
}
