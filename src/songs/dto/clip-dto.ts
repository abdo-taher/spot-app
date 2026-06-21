import { IsMilitaryTime, IsNotEmpty, IsString } from "class-validator";

export class ClipDto {
    @IsString()
    @IsNotEmpty()
    @IsMilitaryTime()
    readonly startTime: string;

    @IsString()
    @IsNotEmpty()
    @IsMilitaryTime()
    readonly endTime: string;
}