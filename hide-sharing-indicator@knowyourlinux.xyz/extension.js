import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

export default class HideScreenSharingExtension extends Extension {
    enable() {
        // We use the optional chaining operator (?.) to prevent crashes 
        // if the indicator isn't present at the moment of enabling
        this._indicator = Main.panel.statusArea.screenSharing;
        if (this._indicator) {
            this._indicator.hide();
        }
    }

    disable() {
        if (this._indicator) {
            this._indicator.show();
        }
    }
}
