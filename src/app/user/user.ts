import { Component, Input } from '@angular/core';
import { Iuser } from '../models/user.model';
import { Data } from '@angular/router';
import { PostService } from '../services/postservice';
import { Userservice } from '../services/userservice';
@Component({
  selector: 'app-user',
  standalone: false,
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {
  user!: Iuser;

  @Input() userid!: number;
  @Input() createdate!: Date;

  constructor(private userservice: Userservice) {}

  ngOnInit() {
    this.userservice.getUserById(this.userid).subscribe(foundUser=>{
       if (foundUser) {
      this.user = foundUser;
    }
  }
    )

  }
}
