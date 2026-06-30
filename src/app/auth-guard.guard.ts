import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ToolsService } from './tools.service';

export const authGuardGuard: CanActivateFn = (route, state) => {
  const authGuardGuard = inject(ToolsService)
  const router = inject(Router)


  if(authGuardGuard.enigmaV2){
    return true
  }
  router.navigate(['/**'])
  return false

};
