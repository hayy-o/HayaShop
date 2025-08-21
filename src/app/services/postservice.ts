import { Injectable } from '@angular/core';
import { IPost } from '../models/post.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private apiurl='http://localhost:3000/posts';
  constructor(private http:HttpClient){}

  getposts():Observable<IPost[]>{
    // return[...this.posts]
    return this.http.get<IPost[]>(this.apiurl);
  }
addpost(post:IPost):Observable<IPost>{
//  const id = this.posts.length ? Math.max(...this.posts.map(p => p.id)) + 1 : 1;
//   this.posts.push({ ...post, id });
return this.http.post<IPost>(this.apiurl,post);
}
deletePost(id:number):Observable<void>{
//  this.posts = this.posts.filter(p => p.id !== id);
return this.http.delete<void>(`${this.apiurl}/${id}`)
}
getpostbyid(id:number):Observable<IPost>{
  return this.http.get<IPost>(`${this.apiurl}/${id}`)
}




}
