import { Injectable } from '@angular/core';
import { Iuser } from '../models/user.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Userservice {
private apiurl='http://localhost:3000/users';
 private currentUser: Iuser|null=null
  constructor(private http: HttpClient) {}

 getUserById(id: number):Observable<Iuser> {
    // return this.users.find(u => u.id === id);
    return this.http.get<Iuser>(`${this.apiurl}/${id}`)
  }

  getAllUsers():Observable<Iuser[]> {
    // return this.users;
    return this.http.get<Iuser[]>(this.apiurl)
  }
  login(username: string, password: string):Observable<Iuser|null> {
     return this.http.get<Iuser>(`${this.apiurl}?username=${username}&password=${password}`)
  }
  setLoggedInUser(user:Iuser){
    this.currentUser=user;
    localStorage.setItem('user',JSON.stringify(user))
  }
  getLoggedInUser():Iuser|null{
   return this.currentUser||JSON.parse(localStorage.getItem('user')!);
  }
  logout(){
    this.currentUser=null;
    localStorage.removeItem('user');
  }
 isAuthenticated():boolean {
  return this.getLoggedInUser()!==null;
 }
}


