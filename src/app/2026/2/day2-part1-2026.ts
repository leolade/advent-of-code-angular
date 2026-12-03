import { Injectable } from '@angular/core';
import {Solution} from "../../puzzle-day/solution";

@Injectable()
export class Day2Part12026 extends Solution<string, number> {
    problemName = 'Fulminating Farmland - Part 1';

    protected override process(input: string): number {
        const waypoints: string[] = 'roygbv'.split('');
        return input.split('')
            .reduce((distance: number, programInstruction: string, programInstructionIndex: number, instructions: string[]) => {
                const prevInstruction: string = programInstructionIndex > 0 ? instructions[programInstructionIndex - 1] : waypoints[0];
                const steps = waypoints.indexOf(prevInstruction) >= waypoints.indexOf(programInstruction)
                    ?  (6 - Math.abs(waypoints.indexOf(programInstruction) - waypoints.indexOf(prevInstruction)))
                    :  Math.abs((waypoints.indexOf(prevInstruction) - Math.abs(waypoints.indexOf(programInstruction))));
                return distance + steps;
            }, 0);
    }
}
