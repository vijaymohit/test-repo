import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): { lang: string; message: string } {
  const data = {
    lang: "nest",
    message: "hi iam mohit vijay",
  }
  return data
}

}
