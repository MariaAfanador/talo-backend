import { Injectable } from '@nestjs/common';
import { StatesRepository } from '../repositories/states.repository';
import {
  StateNotFoundException,
  StateAlreadyExistsException,
} from '../exceptions/states.exception';
import { CreateStateDto } from '../dtos/request/create-state.dto';
import { UpdateStateDto } from '../dtos/request/update-state.dto';

@Injectable()
export class StatesService {
  constructor(private readonly statesRepository: StatesRepository) {}

  find() {
    return this.statesRepository.find();
  }

  async findById(id: string) {
    const state = await this.statesRepository.findById(id);
    if (!state) throw new StateNotFoundException();
    return state;
  }

  async create(createStateDto: CreateStateDto) {
    const { name } = createStateDto;
    const state = await this.statesRepository.findByName(name, {
      name: true,
    });
    if (state) throw new StateAlreadyExistsException();
    return this.statesRepository.create(createStateDto);
  }

  async update(id: string, updateStateDto: UpdateStateDto) {
    const state = await this.statesRepository.findById(id, { id: true });
    if (!state) throw new StateNotFoundException();
    await this.statesRepository.update(id, updateStateDto);
  }

  async delete(id: string) {
    const state = await this.statesRepository.findById(id, { id: true });
    if (!state) throw new StateNotFoundException();
    await this.statesRepository.delete(id);
  }
}
