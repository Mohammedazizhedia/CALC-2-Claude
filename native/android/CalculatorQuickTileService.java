package com.mohammed.calculator;

import android.app.PendingIntent;
import android.content.Intent;
import android.os.Build;
import android.service.quicksettings.Tile;
import android.service.quicksettings.TileService;
import android.graphics.drawable.Icon;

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

        // Android's TileService guidance distinguishes safe lock-screen actions:
        // launch the Activity directly from this service while keyguard is showing.
        // MainActivity opts into showWhenLocked/turnScreenOn, so CALC can be used
        // without dismissing the user's device credential screen.
        if (isLocked()) {
            startActivity(intent);
            return;
        }

        // On an unlocked device, collapse Quick Settings as part of the launch.
        if (Build.VERSION.SDK_INT >= 34) {
            PendingIntent pending = PendingIntent.getActivity(
                this, 701, intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
            );
            startActivityAndCollapse(pending);
        } else {
            startActivityAndCollapse(intent);
        }
    }
}
