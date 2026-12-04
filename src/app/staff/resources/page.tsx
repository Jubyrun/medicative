'use client';

import React, { useState } from 'react';
import StaffShell from '@/components/StaffShell';
import { AMBULANCES, DOCTORS, LAB_TESTS } from '@/data/networkData';

interface ResourceItem {
    id: number;
    name: string;
    category: string;
    department: string;
    quantity: number;
    unit: string;
    status: 'operational' | 'maintenance' | 'low_stock';
}

interface ResourceRequestItem {
    id: number;
    title: string;
    urgency: string;
    quantity: number;
    status: string;
}

const INITIAL_RESOURCES: ResourceItem[] = [
    { id: 1, name: 'Portable Oxygen Concentrator', category: 'Equipment', department: 'Emergency / ICU', quantity: 6, unit: 'units', status: 'operational' },
    { id: 2, name: '12-Lead Digital ECG Cart', category: 'Equipment', department: 'Cardiology OPD', quantity: 2, unit: 'units', status: 'operational' },
    { id: 3, name: 'Sterile Dressing Packs', category: 'Consumable', department: 'Surgical Ward', quantity: 42, unit: 'packs', status: 'low_stock' },
];

const INITIAL_REQ: ResourceRequestItem[] = [
    { id: 1, title: 'Replace ECG limb clamp leads in Ward 2', urgency: 'Priority', quantity: 4, status: 'requested' },
    { id: 2, title: 'Refill pulse oximeter sensor batteries', urgency: 'Routine', quantity: 10, status: 'approved' },
];

export default function StaffResourcesPage() {
    const [doctors, setDoctors] = useState(
        DOCTORS.filter((d) => d.hospitalId === 1).map((d) => ({
            ...d,
            preferredDays: ['Monday', 'Wednesday', 'Saturday'],
        }))
    );
    const [resources, setResources] = useState<ResourceItem[]>(INITIAL_RESOURCES);
    const [requests, setRequests] = useState<ResourceRequestItem[]>(INITIAL_REQ);
    const [hospitalLabs, setHospitalLabs] = useState(LAB_TESTS.filter((t) => t.hospitalName === 'Northfield Community Hospital'));
    const [hospitalAmbulances, setHospitalAmbulances] = useState(
        AMBULANCES.filter((a) => a.hospitalName === 'Northfield Community Hospital')
    );
    const [notice, setNotice] = useState<string | null>(null);

    const flash = (msg: string) => setNotice(msg);

    const withdrawSlot = (docId: number, slotId: number) => {
        setDoctors((prev) =>
            prev.map((d) => (d.id === docId ? { ...d, slots: d.slots.filter((s) => s.id !== slotId) } : d))
        );
        flash('Doctor consultation slot withdrawn.');
    };

    const addDoctor = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const fd = new FormData(event.currentTarget);
        const name = String(fd.get('name') || '');
        setDoctors((prev) => [
            ...prev,
            {
                id: Date.now(),
                initial: name.slice(0, 1).toUpperCase() || 'D',
                initialVariant: 'default',
                name,
                credentials: String(fd.get('credentials') || 'MBBS'),
                specialty: String(fd.get('specialty') || 'Specialist'),
                specialtySlug: 'medicine',
                hospitalId: 1,
                hospitalName: 'Northfield Community Hospital',
                hospitalPhone: '+8801700000101',
                district: 'Rangpur',
                languages: ['bn', 'en'],
                offersVideo: true,
                offersHomeVisits: false,
                bio: String(fd.get('bio') || ''),
                slots: [],
                preferredDays: ['Sunday', 'Tuesday'],
            },
        ]);
        flash(`Doctor profile for ${name} added.`);
        event.currentTarget.reset();
    };

    const addResource = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const fd = new FormData(event.currentTarget);
        const item: ResourceItem = {
            id: Date.now(),
            name: String(fd.get('name') || ''),
            category: String(fd.get('category') || 'Equipment'),
            department: String(fd.get('department') || 'General'),
            quantity: Number(fd.get('quantity') || 1),
            unit: String(fd.get('unit') || 'units'),
            status: (fd.get('status') as ResourceItem['status']) || 'operational',
        };
        setResources((prev) => [item, ...prev]);
        flash(`Saved hospital resource: ${item.name}.`);
        event.currentTarget.reset();
    };

    return (
        <StaffShell active="resources">
            <section className="staff-page-heading">
                <div>
                    <p className="eyebrow"><span className="eyebrow-line"></span> WORKFORCE, CAPACITY &amp; RESOURCES</p>
                    <h1>Hospital <em>resources.</em></h1>
                    <p>Coordinate doctor schedules respecting preferences, manage rooms/equipment/consumables, and keep capacity reports fresh.</p>
                </div>
                <div className="queue-count"><strong>{doctors.length}</strong><span>listed<br />doctors</span></div>
            </section>

            {notice && <div className="notice notice-success" role="status">{notice}</div>}

            <div className="operations-grid" style={{ width: '100%', margin: '0 0 32px' }}>
                <section className="feedback-panel">
                    <p className="eyebrow">HOSPITAL PROFILE</p>
                    <h2>Facility capabilities</h2>
                    <form
                        className="feedback-form"
                        onSubmit={(e) => {
                            e.preventDefault();
                            flash('Hospital profile capabilities updated.');
                        }}
                    >
                        <label>Address<input defaultValue="Station Road, Rangpur Sadar" required /></label>
                        <label>Phone<input defaultValue="+8801700000101" /></label>
                        <label>Operating hours<input defaultValue="OPD 8:00 AM – 9:00 PM · 24/7 Emergency" /></label>
                        <label>Departments (comma separated)<input defaultValue="Cardiology, Paediatrics, Internal Medicine, Diagnostics" /></label>
                        <label className="consent-check"><input type="checkbox" defaultChecked /><span>Hospital supports validated video consultations</span></label>
                        <label className="consent-check"><input type="checkbox" /><span>Hospital supports confirmed doctor home visits</span></label>
                        <button className="request-button" type="submit">Update hospital profile</button>
                    </form>
                </section>

                <section className="feedback-panel">
                    <p className="eyebrow">DOCTOR ROSTER</p>
                    <h2>Add specialist doctor</h2>
                    <form className="feedback-form" onSubmit={addDoctor}>
                        <label>Doctor name<input name="name" required /></label>
                        <label>Credentials<input name="credentials" placeholder="MBBS, FCPS" /></label>
                        <label>
                            Primary specialty
                            <select name="specialty" required>
                                <option value="Cardiology">Cardiology</option>
                                <option value="Paediatrics">Paediatrics</option>
                                <option value="Internal Medicine">Internal Medicine</option>
                                <option value="Orthopedics">Orthopedics</option>
                            </select>
                        </label>
                        <label>Bio<textarea name="bio" rows={2}></textarea></label>
                        <button className="request-button" type="submit">Add doctor profile</button>
                    </form>
                </section>

                <section className="feedback-panel">
                    <p className="eyebrow">CONSULTATION SCHEDULE</p>
                    <h2>Publish doctor slot</h2>
                    <p className="form-help">Slots must align with the doctor&apos;s stated preferred days and cannot overlap existing bookings.</p>
                    <form
                        className="feedback-form"
                        onSubmit={(e) => {
                            e.preventDefault();
                            flash('New consultation slot published for selected specialist.');
                            e.currentTarget.reset();
                        }}
                    >
                        <label>
                            Doctor
                            <select required>
                                {doctors.map((d) => (
                                    <option key={d.id} value={d.id}>{d.name}</option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Consultation mode
                            <select required>
                                <option value="in_person">In-person</option>
                                <option value="video">Video consultation</option>
                                <option value="home_visit">Home visit</option>
                            </select>
                        </label>
                        <label>Starts at<input type="datetime-local" required /></label>
                        <label>Ends at<input type="datetime-local" required /></label>
                        <button className="request-button" type="submit">Publish slot</button>
                    </form>
                </section>

                <section className="feedback-panel">
                    <p className="eyebrow">ROOMS, EQUIPMENT &amp; CONSUMABLES</p>
                    <h2>Record hospital resource</h2>
                    <form className="feedback-form" onSubmit={addResource}>
                        <label>
                            Category
                            <select name="category" required>
                                <option value="Room">Room</option>
                                <option value="Equipment">Medical equipment</option>
                                <option value="Consumable">Consumable</option>
                            </select>
                        </label>
                        <label>Resource name<input name="name" required placeholder="e.g. Oxygen concentrator" /></label>
                        <label>Department<input name="department" placeholder="Emergency / ICU" /></label>
                        <label>Quantity<input type="number" name="quantity" min={0} defaultValue={1} required /></label>
                        <label>Unit<input name="unit" defaultValue="units" required /></label>
                        <label>
                            Status
                            <select name="status" required>
                                <option value="operational">Operational</option>
                                <option value="maintenance">Maintenance</option>
                                <option value="low_stock">Low stock</option>
                            </select>
                        </label>
                        <button className="request-button" type="submit">Save resource</button>
                    </form>
                </section>
            </div>

            <section className="results-section" style={{ width: '100%' }}>
                <div className="section-heading"><h2>Doctor schedules</h2></div>
                {doctors.map((doctor) => (
                    <article key={doctor.id} className="nurse-card">
                        <div className="nurse-card-head">
                            <div>
                                <p className="eyebrow">{doctor.specialty}</p>
                                <h3>{doctor.name}, {doctor.credentials}</h3>
                                <p>Languages: {doctor.languages.join(', ')} {doctor.offersVideo ? '· Video enabled' : ''}</p>
                            </div>
                            <div className="nurse-preferences">
                                <span>PREFERRED DAYS</span>
                                <strong>{doctor.preferredDays.join(', ')}</strong>
                            </div>
                        </div>
                        <div className="shift-list">
                            {doctor.slots.length > 0 ? (
                                doctor.slots.map((slot) => (
                                    <div key={slot.id} className="shift-row">
                                        <span className="shift-name">{slot.mode.replace('_', ' ').toUpperCase()}</span>
                                        <strong>{slot.startsAtLabel}</strong>
                                        <span>Available</span>
                                        <button className="secondary-button" type="button" onClick={() => withdrawSlot(doctor.id, slot.id)}>Withdraw slot</button>
                                    </div>
                                ))
                            ) : (
                                <p className="no-shifts">No upcoming slots published.</p>
                            )}
                        </div>
                    </article>
                ))}
            </section>

            <section className="results-section" style={{ width: '100%' }}>
                <div className="section-heading"><h2>Provider capacity updates (Beds, Blood, Ambulances, Labs, Pharmacy)</h2></div>
                <div className="operations-grid" style={{ width: '100%', margin: '0 0 24px' }}>
                    <section className="feedback-panel">
                        <h3>Update bed inventory</h3>
                        <form className="feedback-form" onSubmit={(e) => { e.preventDefault(); flash('Bed capacity updated for network directory.'); }}>
                            <label>Ward<input required placeholder="General Medicine" /></label>
                            <label>Bed label<input required placeholder="Bed M-04" /></label>
                            <label>Bed type<select><option>General</option><option>Cabin</option><option>ICU</option><option>NICU</option></select></label>
                            <label>Status<select><option>Available</option><option>Occupied</option><option>Maintenance</option></select></label>
                            <button className="request-button" type="submit">Save bed capacity</button>
                        </form>
                    </section>
                    <section className="feedback-panel">
                        <h3>Update blood inventory</h3>
                        <form className="feedback-form" onSubmit={(e) => { e.preventDefault(); flash('Blood inventory timestamp refreshed.'); }}>
                            <label>Blood group<select>{['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => <option key={bg}>{bg}</option>)}</select></label>
                            <label>Units available<input type="number" min={0} defaultValue={4} required /></label>
                            <button className="request-button" type="submit">Report blood units</button>
                        </form>
                    </section>
                    <section className="feedback-panel">
                        <h3>Add pharmacy medicine</h3>
                        <form className="feedback-form" onSubmit={(e) => { e.preventDefault(); flash('Medicine added to hospital pharmacy listing.'); e.currentTarget.reset(); }}>
                            <label>Medicine name<input required /></label>
                            <label>Price (BDT)<input type="number" step="0.01" min="1" required /></label>
                            <label>Stock<input type="number" min="0" required /></label>
                            <button className="request-button" type="submit">Save medicine</button>
                        </form>
                    </section>
                    <section className="feedback-panel">
                        <h3>Add laboratory test</h3>
                        <form className="feedback-form" onSubmit={(e) => { e.preventDefault(); flash('Diagnostic test published under hospital laboratory.'); e.currentTarget.reset(); }}>
                            <label>Test name<input required /></label>
                            <label>Turnaround<input placeholder="Same day" /></label>
                            <label>Price (BDT)<input type="number" step="0.01" min="0" /></label>
                            <button className="request-button" type="submit">Add test</button>
                        </form>
                    </section>
                </div>

                {hospitalAmbulances.map((amb) => (
                    <article key={amb.id} className="shift-row">
                        <strong>{amb.label}</strong>
                        <span>{amb.status.toUpperCase()} · Updated {amb.updatedLabel}</span>
                        <div className="staff-actions">
                            <select
                                value={amb.status}
                                onChange={(e) => {
                                    const nextStatus = e.target.value as 'available' | 'reserved' | 'unavailable';
                                    setHospitalAmbulances((prev) => prev.map((a) => (a.id === amb.id ? { ...a, status: nextStatus, updatedLabel: 'just now' } : a)));
                                }}
                            >
                                <option value="available">Available</option>
                                <option value="unavailable">Unavailable</option>
                                <option value="reserved">Reserved</option>
                            </select>
                            <button className="secondary-button" type="button" onClick={() => flash(`Verified freshness timestamp for ${amb.label}.`)}>
                                Verify timestamp
                            </button>
                        </div>
                    </article>
                ))}

                {hospitalLabs.map((lab) => (
                    <article key={lab.id} className="shift-row">
                        <strong>{lab.laboratoryName} · {lab.name}</strong>
                        <span>{lab.integrationMode === 'live_api' ? 'Live API' : 'Manual updates'} · {lab.operatingHours}</span>
                        <div className="staff-actions">
                            <button
                                className="secondary-button"
                                type="button"
                                onClick={() => {
                                    setHospitalLabs((prev) => prev.map((l) => (l.id === lab.id ? { ...l, updatedLabel: 'just now' } : l)));
                                    flash(`Updated laboratory status for ${lab.laboratoryName}.`);
                                }}
                            >
                                Update lab
                            </button>
                        </div>
                    </article>
                ))}
            </section>

            <section className="results-section" style={{ width: '100%' }}>
                <div className="section-heading"><h2>Equipment, rooms &amp; internal resource requests</h2></div>
                {resources.map((resource) => (
                    <article key={resource.id} className="shift-row">
                        <strong>{resource.name} ({resource.category})</strong>
                        <span>{resource.department} · {resource.quantity} {resource.unit} · {resource.status.replace('_', ' ')}</span>
                        <button className="secondary-button" type="button" onClick={() => flash(`Updated ${resource.name} count.`)}>Update</button>
                    </article>
                ))}

                {requests.map((req) => (
                    <article key={req.id} className="shift-row" style={{ marginTop: '10px' }}>
                        <strong>{req.title}</strong>
                        <span>{req.urgency} · Qty {req.quantity} · {req.status}</span>
                        {req.status === 'requested' ? (
                            <button
                                className="secondary-button"
                                type="button"
                                onClick={() => {
                                    setRequests((prev) => prev.map((r) => (r.id === req.id ? { ...r, status: 'approved' } : r)));
                                    flash(`Approved internal resource request: ${req.title}`);
                                }}
                            >
                                Approve
                            </button>
                        ) : (
                            <span className="shift-updated">Reviewed by Hospital Admin</span>
                        )}
                    </article>
                ))}
            </section>
        </StaffShell>
    );
}
