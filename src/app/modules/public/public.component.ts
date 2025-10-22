/**
 * @author Boris Maidana
 */
import {ChangeDetectionStrategy, Component, ViewEncapsulation} from '@angular/core';

@Component({
  selector: 'app-public',
  templateUrl: './public.component.html',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PublicComponent {

  constructor() {
  }
}
