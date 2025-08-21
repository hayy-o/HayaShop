import { Component, OnInit } from '@angular/core';
import { IPost } from '../models/post.model';
import { FormsModule  } from '@angular/forms';
import { PostService } from '../services/postservice';
@Component({
  selector: 'app-posts',
    standalone: false,
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class Posts implements OnInit {
 displayPosts: IPost[] = [];
   showform: boolean = false;
    newPost: IPost = {
    id: 0,
    title: "",
    body: "",
    imgurl: "",
    userid: 0,
    date: new Date(),
    like: false,
    likes: 0,
    comments:[]
  };
  constructor(private hamde:PostService){
  }
  ngOnInit() {
    this.showPosts();
  }
  showPosts(){
  this.hamde.getposts().subscribe(posts=>{
   this.displayPosts=posts;
  });
  }
 toggleForm() {
    this.showform = !this.showform;
  }
  addpost(){
    this.hamde.addpost(this.newPost);
    this.showPosts();
    this.newPost = {
      id: 0,
      title: "",
      body: "",
      imgurl: "",
      userid: 0,
      date: new Date(),
      like: false,
      likes: 0,
      comments:[]
    };
  }
  deletePost(id:number){
    this.hamde.deletePost(id);
    this.showPosts();
  }
  likecounter(post:IPost){
  post.like=true;
  post.likes=++post.likes
}
comment:string="";
addcoment(post:IPost){
  post.comments.push(this.comment);
  this.comment="";
}

}



