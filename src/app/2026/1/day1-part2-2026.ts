import {inject, Injectable } from '@angular/core';
import {Solution} from "../../puzzle-day/solution";
import {ArrayUtils} from "../../utils/services/array-utils";

@Injectable()
export class Day1Part22026 extends Solution<number[], number> {

    problemName = 'Dusty Shed - Part 2';
    arrayUtils = inject(ArrayUtils);

    protected override transform(rawInput: string): number[] {
        return this.inputUtils.toNumberArray(rawInput);
    }

    protected override process(input: number[]): number {
        // On compte chaque occurence de chaque nombre.
        const counters = input.reduce<Map<number, number>>((prev, curr) => {
            prev.set(curr, (prev.get(curr) || 0) + 1);
            return prev;
        }, new Map<number, number>());

        return Array.from(counters.entries())
            .sort(([e1Value, e1Counter], [e2Value, e2Counter]) => e1Counter - e2Counter) // On tri du plus petit au plus grand
            .slice(0, 3) // on garde les trois premiers
            .map(([value, counter]) => value) // On garde la valeur.
            .reduce(this.arrayUtils.multiply);
    }
}
