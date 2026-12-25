import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { UserComponent } from './user/user.component';
import { DUMMY_USERS } from './dummy-users';
import { UserTaskComponent } from './user-task/user-task.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    UserComponent,
    UserTaskComponent
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent { 
users=DUMMY_USERS
  selectedUserId = 'u1'
  
  get selectedUser() {
    return this.users.find(user => user.id === this.selectedUserId)!;
  }
  onSelectUser(userId: string) {
    console.log('Selected user ID:', userId);
    this.selectedUserId = userId;
  }


}

