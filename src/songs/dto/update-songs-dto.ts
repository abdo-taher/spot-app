import { Type } from "class-transformer";
import { IsArray, IsMilitaryTime, IsNotEmpty, IsString, ValidateNested } from "class-validator";
import { ClipDto } from "./clip-dto";

export class UpdateSongsDto {

    @IsString()
    @IsNotEmpty()
    readonly title: string;

    @IsNotEmpty()
    @IsString()
    readonly artist: string;

    @IsNotEmpty()
    @IsString()
    @IsMilitaryTime()
    readonly duration: string;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ClipDto)
    readonly clips: ClipDto[];

}