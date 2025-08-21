import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child-test',
  standalone: false,
  templateUrl: './child-test.html',
  styleUrl: './child-test.css'
})
export class ChildTest {
  @Input() messge:string="";
  id:number=5;
  @Output()idevent:EventEmitter<number>= new EventEmitter<number>();
  sendid(){
    this.idevent.emit(this.id);
  }


}
