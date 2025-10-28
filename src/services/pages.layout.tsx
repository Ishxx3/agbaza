import React, { ReactNode } from 'react';
import GeneralLayout from '../components/layouts/GeneralLayout';
// import TestNeilLayout from '../components/layouts/TestNeilLayout';


export function withGeneralLayout(Component: ReactNode) {
  return <GeneralLayout>{Component}</GeneralLayout>;
}


{/* SECOND WAY TO USE THIS */}
// export function withTestNeilLayout(Component: ReactNode) {
//   return <TestNeilLayout>{Component}</TestNeilLayout>;
// }
