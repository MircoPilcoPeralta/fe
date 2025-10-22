/**
 * @author Boris Maidana
 */
import {ChangeDetectionStrategy, Component, OnInit, ViewEncapsulation} from '@angular/core';

@Component({
  selector: 'app-secure',
  templateUrl: './secure.component.html',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SecureComponent implements OnInit {

  constructor() {
  }

  ngOnInit(): void {
  }
}
