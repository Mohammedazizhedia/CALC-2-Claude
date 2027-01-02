package com.mohammed.calculator;

import android.app.PendingIntent;
import android.content.Intent;
import android.graphics.drawable.Icon;
import android.os.Build;
import android.service.quicksettings.Tile;
import android.service.quicksettings.TileService;

public class CalculatorQuickTileService extends TileService {
    @Override
    public void onTileAdded() { updateTile(); }

    @Override
    public void onStartListening() { updateTile(); }

    private void updateTile() {
        Tile tile = getQsTile();
        if (tile == null) return;
        tile.setLabel("CALC");
        tile.setSubtitle("Open calculator");
        tile.setState(Tile.STATE_INACTIVE);
        tile.setIcon(Icon.createWithResource(this, R.drawable.ic_qs_calc));
        tile.updateTile();
    }

    @Override
    public void onClick() {
        Intent intent = new Intent(this, MainActivity.class);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK
            | Intent.FLAG_ACTIVITY_SINGLE_TOP
            | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        intent.putExtra("calc_from_lock", isLocked());

        // On Android 14+ (API 34+), use startActivityAndCollapse(PendingIntent) for both
        // locked and unlocked launches so Quick Settings collapses and MainActivity
        // (showWhenLocked="true") appears immediately over the lock screen without
        // dismissing the user's device credential screen.
        if (Build.VERSION.SDK_INT >= 34) {
            PendingIntent pending = PendingIntent.getActivity(
                this,
                701,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
            );
            try {
                startActivityAndCollapse(pending);
            } catch (Exception e) {
                startActivity(intent);
            }
            return;
        }

        // On Android 13 and below, collapse the shade when possible and fall back cleanly.
        try {
            startActivityAndCollapse(intent);
        } catch (Exception e) {
            startActivity(intent);
        }
    }
}
