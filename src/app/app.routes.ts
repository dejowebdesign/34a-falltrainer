import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
    title: '34a Falltrainer – Start',
  },
  {
    path: 'scenarios',
    loadComponent: () =>
      import('./features/scenarios/scenario-list.component').then((m) => m.ScenarioListComponent),
    title: '34a Falltrainer – Fälle',
  },
  {
    path: 'scenarios/:id',
    loadComponent: () =>
      import('./features/scenarios/scenario-detail.component').then(
        (m) => m.ScenarioDetailComponent,
      ),
    title: '34a Falltrainer – Fall',
  },
  {
    path: 'scenarios/:id/stage/1',
    loadComponent: () =>
      import('./features/stage-one/stage-one.component').then((m) => m.StageOneComponent),
    title: '34a Falltrainer – Stufe 1',
  },
  {
    path: 'scenarios/:id/stage/2',
    loadComponent: () =>
      import('./features/stage-two/stage-two.component').then((m) => m.StageTwoComponent),
    title: '34a Falltrainer – Stufe 2',
  },
  {
    path: 'scenarios/:id/stage/3',
    loadComponent: () =>
      import('./features/stage-three/stage-three.component').then((m) => m.StageThreeComponent),
    title: '34a Falltrainer – Stufe 3',
  },
  {
    path: 'scenarios/:id/result',
    loadComponent: () =>
      import('./features/result/result.component').then((m) => m.ResultComponent),
    title: '34a Falltrainer – Ergebnis',
  },
  {
    path: 'aufgaben-nach-themengebieten',
    loadComponent: () =>
      import('./features/aufgaben-nach-themengebieten/aufgaben-nach-themengebieten.component').then(
        (m) => m.AufgabenNachThemengebietenComponent,
      ),
    title: '34a Falltrainer – Aufgaben nach Themengebieten',
  },
  {
    path: 'strafgesetzbuch',
    loadComponent: () =>
      import('./features/strafgesetzbuch/strafgesetzbuch.component').then(
        (m) => m.StrafgesetzbuchComponent,
      ),
    title: '34a Falltrainer – Strafgesetzbuch',
  },
  {
    path: 'bgb',
    loadComponent: () => import('./features/bgb/bgb.component').then((m) => m.BgbComponent),
    title: '34a Falltrainer – Bürgerliches Gesetzbuch',
  },
  {
    path: 'jedermannsrechte',
    loadComponent: () =>
      import('./features/jedermannsrechte/jedermannsrechte.component').then(
        (m) => m.JedermannsrechteComponent,
      ),
    title: '34a Falltrainer – Jedermannsrechte',
  },
  {
    path: 'pruefungssimulation',
    loadComponent: () =>
      import('./features/oral-exam/oral-exam-intro.component').then(
        (m) => m.OralExamIntroComponent,
      ),
    title: '34a Falltrainer – Prüfungssimulation',
  },
  {
    path: 'pruefungssimulation/durchfuehrung',
    loadComponent: () =>
      import('./features/oral-exam/oral-exam-run.component').then((m) => m.OralExamRunComponent),
    title: '34a Falltrainer – Prüfungssimulation (Durchführung)',
  },
  {
    path: 'pruefungssimulation/auswertung',
    loadComponent: () =>
      import('./features/oral-exam/oral-exam-evaluation.component').then(
        (m) => m.OralExamEvaluationComponent,
      ),
    title: '34a Falltrainer – Prüfungssimulation (Auswertung)',
  },
  {
    path: 'pruefungssimulation/audit',
    loadComponent: () =>
      import('./features/oral-exam/oral-exam-audit.component').then(
        (m) => m.OralExamAuditComponent,
      ),
    title: '34a Falltrainer – Prüfungssimulation (Audit)',
  },
  { path: '**', redirectTo: '' },
];
