import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { GradeCalculator } from './components/GradeCalculator';
import { GpaCalculator } from './components/GpaCalculator';
import { CgpaToPercentage } from './components/CgpaToPercentage';
import { TipCalculator } from './components/TipCalculator';
import { PercentageCalculator } from './components/PercentageCalculator';
import { LoanCalculator } from './components/LoanCalculator';
import { MortgageCalculator } from './components/MortgageCalculator';
import { PasswordGenerator } from './components/PasswordGenerator';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfService } from './components/TermsOfService';
import { AboutMethodology } from './components/AboutMethodology';
import { ContactPage } from './components/ContactPage';
import { DisclaimerPage } from './components/DisclaimerPage';
import { CookiePolicy } from './components/CookiePolicy';
import { ProgrammaticCalculatorView } from './components/ProgrammaticCalculatorView';
import { CoreToolPage } from './components/groups/CoreToolPage';
import { ScaleToolPage } from './components/groups/ScaleToolPage';
import { GpaToolPage } from './components/groups/GpaToolPage';
import { WhatIfToolPage } from './components/groups/WhatIfToolPage';
import { BlogToolPage } from './components/groups/BlogToolPage';
import { CgpaToolPage } from './components/groups/CgpaToolPage';
import { GapToolPage } from './components/groups/GapToolPage';
import { TeacherToolPage } from './components/groups/TeacherToolPage';
import { MathToolPage } from './components/groups/MathToolPage';
import { FinanceToolPage } from './components/groups/FinanceToolPage';

/**
 * Server-side / static site generation (SSG) render function.
 * Accepts the target route URL and returns the fully populated pre-rendered HTML string.
 */
export function render(url: string = '/'): string {
  return renderToString(
    <React.StrictMode>
      <App
        initialUrl={url}
        syncComponents={{
          GradeCalculator,
          GpaCalculator,
          CgpaToPercentage,
          TipCalculator,
          PercentageCalculator,
          LoanCalculator,
          MortgageCalculator,
          PasswordGenerator,
          PrivacyPolicy,
          TermsOfService,
          AboutMethodology,
          ContactPage,
          DisclaimerPage,
          CookiePolicy,
          ProgrammaticCalculatorView,
          CoreToolPage,
          ScaleToolPage,
          GpaToolPage,
          WhatIfToolPage,
          BlogToolPage,
          CgpaToolPage,
          GapToolPage,
          TeacherToolPage,
          MathToolPage,
          FinanceToolPage,
        }}
      />
    </React.StrictMode>
  );
}

export default render;
