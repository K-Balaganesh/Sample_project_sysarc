import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sample',
  templateUrl: './sample.component.html',
  styleUrls: ['./sample.component.scss']
})
export class SampleComponent {
  constructor(public router : Router){
    
  }
  onUpdate()
   {
      this.router.navigate(['/sample']);
    }

}
