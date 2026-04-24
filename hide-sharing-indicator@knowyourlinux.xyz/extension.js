import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

export default class HideScreenSharingExtension extends Extension {
    enable() {
        this._indicator = Main.panel.statusArea.screenSharing;

        if (this._indicator) {
            // 1. Hide it immediately if it's already there
            this._indicator.hide();

            // 2. Watch for it trying to show up later
            // We connect to the 'notify::visible' signal
            this._signalId = this._indicator.connect('notify::visible', () => {
                if (this._indicator.visible) {
                    this._indicator.hide();
                }
            });
        }
    }

    disable() {
        if (this._indicator) {
            // Disconnect the listener so we don't cause a memory leak
            if (this._signalId) {
                this._indicator.disconnect(this._signalId);
                this._signalId = null;
            }
            // Bring the indicator back
            this._indicator.show();
        }
    }
}
