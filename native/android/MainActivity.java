package com.mohammed.calculator;

import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private void applyLockScreenFlags() {
        // Allow the calculator Activity to be shown and used over the secure keyguard
        // when explicitly launched by the user's Quick Settings tile or lock-screen shortcut.
        // Do NOT dismiss the keyguard: the device remains locked when leaving CALC.
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
            setShowWhenLocked(true);
            setTurnScreenOn(true);
        } else {
            getWindow().addFlags(
                WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED
                    | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
            );
        }
    }

    private void routeShortcutIntent(Intent intent) {
        if (intent == null || getBridge() == null || getBridge().getWebView() == null) return;
        String mode = intent.getStringExtra("calc_mode");
        if (mode == null || mode.isEmpty()) return;
        if (!mode.matches("^(std|sci|graph|conv|tools|history)$")) return;
        getBridge().getWebView().post(() -> getBridge().getWebView().evaluateJavascript(
            "(function(){if(window.calcSelectMode)window.calcSelectMode('" + mode + "');})()",
            null
        ));
    }

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(BilingualSpeechRecognitionPlugin.class);
        registerPlugin(CalcTextToSpeechPlugin.class);
        registerPlugin(CalcHapticsPlugin.class);
        registerPlugin(CalcWidgetPlugin.class);
        super.onCreate(savedInstanceState);

        applyLockScreenFlags();
        routeShortcutIntent(getIntent());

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

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        applyLockScreenFlags();
        routeShortcutIntent(intent);
    }

    @Override
    public void onResume() {
        super.onResume();
        applyLockScreenFlags();
    }
}
