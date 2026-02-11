import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';

@Injectable()
export class ViewApiGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    const canView = request.cookies?.view_api_data;

    if (canView === 'true') {
      return true; // ✅ allow request
    }

    throw new ForbiddenException(
      'You are not allowed to view this data',
    );
  }
}
