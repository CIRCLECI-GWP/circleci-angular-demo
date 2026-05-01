# CircleciAngularDemo

[![CircleCI](https://circleci.com/gh/CIRCLECI-GWP/circleci-angular-demo/tree/main.svg?style=svg)](https://circleci.com/gh/CIRCLECI-GWP/circleci-angular-demo/tree/main)

Sample project for the CircleCI tutorial *Continuous integration for Angular apps*. This project was generated with [Angular CLI](https://github.com/angular/angular-cli) 21.2.9 and uses standalone components, `provideHttpClient`, and Karma + Jasmine for unit testing.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app reloads automatically on source changes.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. Other available schematics include `directive`, `pipe`, `service`, `class`, `guard`, and `interface`.

## Build

Run `ng build` to build the project. The build artifacts are written to the `dist/` directory.

## Running unit tests

Run `npm run test` to run the unit tests via [Karma](https://karma-runner.github.io) with headless Chrome. The script lives in `package.json` and is also what the CircleCI job runs.

Note: Angular 21 ships with [Vitest](https://vitest.dev/) as the default test runner. This project opts into Karma to match the tutorial article; the choice is set at scaffold time via `ng new --test-runner=karma`.

## Continuous integration

The `.circleci/config.yml` runs the unit tests on every push using the [`circleci/browser-tools@2.4.2`](https://circleci.com/developer/orbs/orb/circleci/browser-tools) orb on a `cimg/node:22.22-browsers` image.

## Further help

To get more help on the Angular CLI use `ng help` or visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
