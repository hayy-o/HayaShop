import { inject, Injectable } from '@angular/core';
import { Router,CanActivateFn } from '@angular/router';
import { Userservice } from './userservice';
export const authgruad:CanActivateFn=()=>{
  const userservice=inject(Userservice);
   const router = inject(Router);
     if(userservice.isAuthenticated()){
    return true;
  }
  router.navigate(['/login'])
  return false;
}
