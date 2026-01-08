import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class UserController {
  constructor(private readonly userService: UsersService) {}

  @Post()
  @ApiOkResponse({ type: CreateUserDto })
  @ApiOperation({ summary: 'Создать всех пользователей' })
  create(@Body() createUserDto: CreateUserDto) {
    if (createUserDto) {
      return this.userService.createUser(createUserDto);
    }
  }

  @Get()
  @ApiOperation({ summary: 'Получить всех пользователей' })
  findAll() {
    return this.userService.users({});
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить одного пользователя' })
  findOne(@Param('id') id: string) {
    return this.userService.user({ id: +id });
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить пользователя' })
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.updateUser({
      where: { id: +id },
      data: updateUserDto,
    });
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить пользователя' })
  remove(@Param('id') id: string) {
    return this.userService.deleteUser({ id: +id });
  }
}
