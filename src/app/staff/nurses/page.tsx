'use client';

import React, { useState } from 'react';
import StaffShell from '@/components/StaffShell';

interface ShiftItem {
    shiftName: string;
    startsAt: string;
    endsAt: string;
    updatedLabel: string;
}

interface NurseItem {
    id: number;
    name: string;
    credentials: string;
    ward: string;
    leaveStatus: 'active' | 'on_leave';
    preferredDays: string[];
    shifts: ShiftItem[];
}

const WEEKDAYS = [
    { key: 'Mon', label: 'Mon' },
    { key: 'Tue', label: 'Tue' },
    { key: 'Wed', label: 'Wed' },
    { key: 'Thu', label: 'Thu' },
    { key: 'Fri', label: 'Fri' },
    { key: 'Sat', label: 'Sat' },
    { key: 'Sun', label: 'Sun' },
];

const INITIAL_NURSES: NurseItem[] = [
    {
        id: 1,
        name: 'Senior Staff Nurse Rina Akter',
        credentials: 'RN, BSc Nursing',
        ward: 'Cardiology & Telemetry Ward',
        leaveStatus: 'active',
        preferredDays: ['Sun', 'Mon', 'Tue', 'Wed'],
        shifts: [
            { shiftName: 'Morning', startsAt: 'Sun, 13 Dec · 8:00 AM', endsAt: '2:00 PM', updatedLabel: '1 hour ago' },
            { shiftName: 'Morning', startsAt: 'Mon, 14 Dec · 8:00 AM', endsAt: '2:00 PM', updatedLabel: '1 hour ago' },
        ],
    },
    {
        id: 2,
        name: 'Staff Nurse Farhana Yasmin',
        credentials: 'RN, Diploma in Midwifery',
        ward: 'Maternity & Paediatric Ward',
        leaveStatus: 'on_leave',
        preferredDays: ['Wed', 'Thu', 'Sat'],
        shifts: [
            { shiftName: 'Evening', startsAt: 'Thu, 17 Dec · 2:00 PM', endsAt: '8:00 PM', updatedLabel: '3 hours ago' },
        ],
    },
    {
        id: 3,
        name: 'Nurse Mahfuza Khatun',
        credentials: 'RN, Critical Care Cert',
        ward: 'Emergency & ICU',
        leaveStatus: 'active',
        preferredDays: ['Sat', 'Sun', 'Mon', 'Thu'],
        shifts: [
            { shiftName: 'Night', startsAt: 'Sat, 12 Dec · 8:00 PM', endsAt: '8:00 AM', updatedLabel: '40 mins ago' },
        ],
    },
];

export default function StaffNursesPage() {
    const [nurses, setNurses] = useState<NurseItem[]>(INITIAL_NURSES);
    const [statusMessage, setStatusMessage] = useState<string | null>(null);

    const totalShifts = nurses.reduce((sum, n) => sum + n.shifts.length, 0);

    const handleAddNurse = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        const fd = new FormData(form);
        const days = fd.getAll('preferred_days').map(String);
        const nextNurse: NurseItem = {
            id: Date.now(),
            name: String(fd.get('name') || ''),
            credentials: String(fd.get('credentials') || 'Qualifications not listed'),
            ward: String(fd.get('ward') || 'Ward not assigned'),
            leaveStatus: 'active',
            preferredDays: days,
            shifts: [],
        };
        setNurses((prev) => [nextNurse, ...prev]);
        setStatusMessage(`Added ${nextNurse.name} to the hospital roster.`);
        form.reset();
    };

    const toggleLeave = (id: number) => {
        setNurses((prev) =>
            prev.map((nurse) =>
                nurse.id === id
                    ? { ...nurse, leaveStatus: nurse.leaveStatus === 'on_leave' ? 'active' : 'on_leave' }
                    : nurse
            )
        );
        setStatusMessage('Nurse leave status updated.');
    };

    const addShift = (event: React.FormEvent<HTMLFormElement>, nurseId: number) => {
        event.preventDefault();
        const form = event.currentTarget;
        const fd = new FormData(form);
        const shiftName = String(fd.get('shift_name') || 'Morning');
        const startsRaw = String(fd.get('starts_at') || '');
        const endsRaw = String(fd.get('ends_at') || '');
        setNurses((prev) =>
            prev.map((nurse) =>
                nurse.id === nurseId
                    ? {
                          ...nurse,
                          shifts: [
                              {
                                  shiftName,
                                  startsAt: startsRaw.replace('T', ' · '),
                                  endsAt: endsRaw.slice(11) || 'End of shift',
                                  updatedLabel: 'just now',
                              },
                              ...nurse.shifts,
                          ],
                      }
                    : nurse
            )
        );
        setStatusMessage('Shift published to roster.');
        form.reset();
    };

    return (
        <StaffShell active="nurses">
            <section className="staff-page-heading">
                <div>
                    <p className="eyebrow"><span className="eyebrow-line"></span> WORKFORCE MANAGEMENT</p>
                    <h1>Nurse <em>roster.</em></h1>
                    <p>Record staff preferences and coordinate coverage with published shifts.</p>
                </div>
                <div className="queue-count"><strong>{nurses.length}</strong><span>nurses<br />in roster</span></div>
            </section>

            {statusMessage && <div className="notice notice-success" role="status">{statusMessage}</div>}

            <section className="roster-compose">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">WORKFORCE</p>
                        <h2>Add a nurse</h2>
                    </div>
                </div>
                <form className="roster-form" onSubmit={handleAddNurse}>
                    <div className="roster-form-grid">
                        <label>Name<input name="name" maxLength={255} required /></label>
                        <label>Qualifications<input name="credentials" maxLength={255} placeholder="e.g. RN, BSc Nursing" /></label>
                        <label>Ward or unit<input name="ward" maxLength={255} placeholder="e.g. Medical ward" /></label>
                    </div>
                    <fieldset className="preference-fieldset">
                        <legend>Preferred working days</legend>
                        <div className="weekday-options">
                            {WEEKDAYS.map((day) => (
                                <label key={day.key}>
                                    <input type="checkbox" name="preferred_days" value={day.key} />
                                    <span>{day.label}</span>
                                </label>
                            ))}
                        </div>
                        <p>Leave every day unchecked if no preference has been recorded.</p>
                    </fieldset>
                    <button className="request-button" type="submit">Add nurse to roster</button>
                </form>
            </section>

            <section className="roster-section" aria-labelledby="roster-title">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">UPCOMING COVERAGE</p>
                        <h2 id="roster-title">Nurse shifts <span className="result-count">{totalShifts}</span></h2>
                    </div>
                </div>

                {nurses.map((nurse) => (
                    <article key={nurse.id} className="nurse-card">
                        <div className="nurse-card-head">
                            <div>
                                <div className="provider-topline">
                                    <p className="provider-specialty">{nurse.ward}</p>
                                    <span className={`status-pill ${nurse.leaveStatus === 'on_leave' ? 'status-declined' : 'status-confirmed'}`}>
                                        {nurse.leaveStatus === 'on_leave' ? 'On leave' : 'Active'}
                                    </span>
                                </div>
                                <h3>{nurse.name}</h3>
                                <p>{nurse.credentials}</p>
                            </div>
                            <p className="nurse-preferences">
                                <span>PREFERRED DAYS</span>
                                <strong>{nurse.preferredDays.length > 0 ? nurse.preferredDays.join(', ') : 'Not specified'}</strong>
                            </p>
                        </div>

                        {nurse.shifts.length > 0 ? (
                            <div className="shift-list">
                                {nurse.shifts.map((shift, idx) => (
                                    <div key={idx} className="shift-row">
                                        <span className="shift-name">{shift.shiftName}</span>
                                        <strong>{shift.startsAt}</strong>
                                        <span>{shift.endsAt}</span>
                                        <span className="shift-updated">Updated {shift.updatedLabel}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="no-shifts">No upcoming published shifts.</p>
                        )}

                        <div className="staff-actions" style={{ marginTop: '10px' }}>
                            <button className="secondary-button" type="button" onClick={() => toggleLeave(nurse.id)}>
                                {nurse.leaveStatus === 'on_leave' ? 'Mark active' : 'Mark on leave'}
                            </button>
                        </div>

                        <details className="assign-shift">
                            <summary>Coordinate a shift</summary>
                            <form className="assign-shift-form" onSubmit={(e) => addShift(e, nurse.id)}>
                                <label>
                                    Shift
                                    <select name="shift_name" required>
                                        <option value="">Choose shift</option>
                                        <option value="Morning">Morning</option>
                                        <option value="Evening">Evening</option>
                                        <option value="Night">Night</option>
                                    </select>
                                </label>
                                <label>Starts<input name="starts_at" type="datetime-local" required /></label>
                                <label>Ends<input name="ends_at" type="datetime-local" required /></label>
                                <button className="request-button" type="submit">Publish shift</button>
                            </form>
                        </details>
                    </article>
                ))}
            </section>
        </StaffShell>
    );
}
