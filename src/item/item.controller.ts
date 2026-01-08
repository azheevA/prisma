import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

import { ItemService } from './item.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@Controller('Items')
export class ItemController {
  constructor(private readonly itemService: ItemService) {}
  @Post()
  createItem(@Body() createItemDto: CreateItemDto) {
    if (createItemDto) {
      return this.itemService.createItem(createItemDto);
    }
  }
  @Get()
  findAllItems() {
    return this.itemService.items({});
  }
  @Get(':id')
  findOneItem(@Param('id') id: string) {
    return this.itemService.post({ id: +id });
  }
  @Patch(':id')
  updateItem(@Param() updateItemDto: UpdateItemDto) {
    return this.itemService.updateItem({
      where: { id: updateItemDto.id },
      data: updateItemDto,
    });
  }
  @Delete(':id')
  removeItem(@Param('id') id: string) {
    return this.itemService.deleteItem({ id: +id });
  }
}
