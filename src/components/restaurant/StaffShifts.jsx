'use client';

import React from 'react';
import { SectionHead } from '../billsoft/billing/shared';
import ManagerPin from './ManagerPin';
import StaffTonight, { NAMES, SCALE, TEAM } from './StaffTonight';
import Timesheet from './Timesheet';

export default function StaffShifts({ country = 'IN' }) {
  return (
    <section id="staff" className="section-padding bg-brand-50">
      <div className="site-container">
        <SectionHead
          label="Staff"
          title="A PIN for Every Person"
          tagline="Managers, cashiers, waiters, kitchen and riders each see only what you allow."
        />
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7"><StaffTonight country={country} /></div>
          <div className="lg:col-span-5"><ManagerPin country={country} /></div>
        </div>
        <Timesheet names={NAMES[country] || NAMES.IN} team={TEAM} end={SCALE} />
      </div>
    </section>
  );
}
