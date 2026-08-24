import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreaterUsuarioDto } from './dto/creater-usuario.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private readonly databaseService: DatabaseService) {}
