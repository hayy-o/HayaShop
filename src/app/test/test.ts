import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-test',
  standalone: false,
  templateUrl: './test.html',
  styleUrl: './test.css'
})
export class Test {
  ishidden:boolean=false;
toggle() {
this.ishidden =!this.ishidden;
}
changevalue(event:any) {
console.log(event.target.value);
}
// student:string="ahmed shawki";
getnum(x:number,y:number):number{
  return x+y;
};
imgurl:string="http/posts/post:id?=2"
hamda:number=3
isactive:boolean=false;
iserror:boolean=false;
username:string="hamde";
hello(){
  console.log("hello from event");
};
users=["mostafa","ali","hamde"];

ishere:boolean=true;
childid!:number;
result(id:number){
  this.childid=id;
}

}
