'use client';
import { useState } from 'react';

interface BookingSectionProps {
  subtitle?: string;
  title: string;
  description: string;
}

export default function BookingSection({ subtitle = 'ONLINE RESERVATION', title, description }: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [arrivalTime, setArrivalTime] = useState('');
  const [people, setPeople] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Traitement du formulaire
  };

  return (
    <section className="booking">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <div className="booking-content">
              <div className="block-text style-2">
                <p className="subtitle" data-aos="fade-up">{subtitle}</p>
                <h3 className="title" data-aos="fade-up">{title}</h3>
                <p className="text" data-aos="fade-up">{description}</p>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="booking-form">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Name*"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-row">
                  <div className="form-group col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Phone*"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group col-md-6">
                    <select className="form-control" value={arrivalTime} onChange={(e) => setArrivalTime(e.target.value)}>
                      <option value="">Arrival time</option>
                      <option>12:00</option>
                      <option>13:00</option>
                      <option>14:00</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group col-md-6">
                    <select className="form-control" value={people} onChange={(e) => setPeople(e.target.value)}>
                      <option value="">Amount of people</option>
                      <option>1 person</option>
                      <option>2 persons</option>
                      <option>3 persons</option>
                      <option>4+ persons</option>
                    </select>
                  </div>
                  <div className="form-group col-md-6">
                    <select className="form-control" value={date} onChange={(e) => setDate(e.target.value)}>
                      <option value="">18/6/2023</option>
                      <option>19/6/2023</option>
                      <option>20/6/2023</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="tf-button style1 text-center w-100">book a table</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}