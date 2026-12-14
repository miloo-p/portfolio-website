import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Infographic: four close-ups of the IncuSync device with a short note on each control.
 */
@Component({
  selector: 'app-closeups',
  imports: [TranslatePipe],
  templateUrl: './closeups.html',
  styleUrl: './closeups.scss',
})
export class Closeups {
  /** The controls shown, as image name and translation key. */
  readonly controls = [
    { image: 'closeup-ear', key: 'EAR' },
    { image: 'closeup-input', key: 'INPUT' },
    { image: 'closeup-knob', key: 'KNOB' },
    { image: 'closeup-preamp', key: 'PREAMP' },
  ];
}
