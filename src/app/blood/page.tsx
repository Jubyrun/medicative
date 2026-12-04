'use client';

import React, { useMemo, useState } from 'react';
import PublicShell from '@/components/PublicShell';
import { BLOOD_INVENTORY, DISTRICTS } from '@/data/networkData';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function BloodPage() {
    const [bloodGroup, setBloodGroup] = useState('');
    const [district, setDistrict] = useState('');

    const filteredInventory = useMemo(() => {
        return BLOOD_INVENTORY.filter((item) => {
            if (bloodGroup && item.bloodGroup !== bloodGroup) {
                return false;
            }
            if (district && item.district !== district) {
                return false;
            }
            return true;
        });
    }, [bloodGroup, district]);

    return (
        <PublicShell active="blood">
            <section className="intro">
                <div className="intro-copy">
                    <p className="eyebrow"><span className="eyebrow-line"></span> PROVIDER-REPORTED INVENTORY</p>
                    <h1>Blood, <em>nearby.</em></h1>
                    <p className="intro-text">Review hospital-reported blood inventory by group and district. Always contact the hospital to confirm current availability before travelling.</p>
                </div>
                <div className="intro-note"><span className="note-dot"></span><span>Provider reported<br /><strong>Not a reservation</strong></span></div>
            </section>

            <section className="search-panel">
                <form className="search-form" onSubmit={(e) => e.preventDefault()}>
                    <label className="select-field">
                        <span className="field-label">BLOOD GROUP</span>
                        <select name="blood_group" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)}>
                            <option value="">All groups</option>
                            {BLOOD_GROUPS.map((group) => (
                                <option key={group} value={group}>{group}</option>
                            ))}
                        </select>
                    </label>
                    <label className="select-field">
                        <span className="field-label">DISTRICT</span>
                        <select name="district" value={district} onChange={(e) => setDistrict(e.target.value)}>
                            <option value="">All districts</option>
                            {DISTRICTS.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </label>
                    <button className="search-button" type="submit">
                        <span className="button-search-icon" aria-hidden="true"></span>
                        <span>Filter</span>
                    </button>
                </form>
            </section>

            <section className="results-section">
                <div className="results-heading">
                    <div>
                        <p className="eyebrow results-kicker">HOSPITAL INVENTORY</p>
                        <h2>Reported blood units <span className="result-count">{filteredInventory.length}</span></h2>
                    </div>
                    <p className="result-caption">Provider updates can change at any time<br />Contact the hospital before travelling</p>
                </div>

                {filteredInventory.length === 0 ? (
                    <div className="empty-state">
                        <span className="empty-symbol" aria-hidden="true">+</span>
                        <h3>No matching inventory reports</h3>
                        <p>Try a different blood group or district.</p>
                    </div>
                ) : (
                    filteredInventory.map((record) => (
                        <article key={record.id} className="blood-row">
                            <div className="blood-group-mark" aria-label={`Blood group ${record.bloodGroup}`}>{record.bloodGroup}</div>
                            <div className="blood-provider">
                                <div className="provider-topline">
                                    <p className="provider-specialty">{record.district} district</p>
                                </div>
                                <h3>{record.hospitalName}</h3>
                                <p className="hospital-line">
                                    <span className="pin-icon" aria-hidden="true"></span>
                                    {record.address} <span className="hospital-divider">/</span> {record.bloodGroup}
                                </p>
                                <p className="freshness">Source: Hospital inventory<br />Network update {record.updatedLabel}</p>
                            </div>
                            <div className="blood-capacity">
                                <span className={`availability-label ${record.isFresh ? '' : 'unavailable-label'}`}>
                                    <span className={record.isFresh ? 'availability-dot' : 'unavailable-dot'}></span>
                                    {record.isFresh ? 'RECENT PROVIDER UPDATE' : 'CONFIRM WITH HOSPITAL'}
                                </span>
                                <strong>{record.unitsAvailable} <small>reported units</small></strong>
                                <p>{record.isFresh ? 'Reported only; call to confirm current availability.' : 'This information may be out of date. Call to confirm.'}</p>
                                <a className="contact-link" href={`tel:${record.phone}`}>Call hospital <span aria-hidden="true">↗</span></a>
                            </div>
                        </article>
                    ))
                )}
            </section>

            <section className="network-band">
                <div className="network-symbol" aria-hidden="true"><span></span><span></span><span></span></div>
                <div><p className="eyebrow">CONFIRM BEFORE TRAVELLING</p><h2>Inventory can change.<br />Call the hospital.</h2></div>
                <p>This directory is informational. It does not reserve blood or confirm that units remain available. For urgent situations, contact local emergency services and the hospital directly.</p>
            </section>
        </PublicShell>
    );
}
