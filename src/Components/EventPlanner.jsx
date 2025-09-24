import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling

const EventPlanner = () => {
    return (
        <div className="event-planner-container">
            {/* Page Header */}
            <header>
                <h1>Welcome to Event Planner</h1>
            </header>
            {/* Section for describing the purpose or overview of the app */}
            <section className="description">
                {/* Description content goes here */}
                <p>
                    Plan and organize your events seamlessly with our intuitive Event Planner app. Whether it's a small gathering or a large conference, we've got you covered!
                </p>
                {/* Primary call-to-action button */}
                <button className="get-started-button">Get Started</button>
            </section>
            <section className="events_categories">
                {/*Social Event types */}
                <ul>
                    <h2>Social events:</h2>
                    <li>Birthday parties</li>
                    <li>Anniversary celebrations</li>
                    <li>Wedding receptions</li>
                    <li>Baby showers</li>
                    <li>Graduation parties</li>
                    <li>Family reunions</li>
                </ul>
                { /* Entertainment-based event type */}
                <ul>
                    <h2>Entertainment events:</h2>
                    <li>Concerts</li>
                    <li>Music festival</li>
                    <li>Film screenings</li> 
                    <li>Comedy shows</li>
                    <li>Art exibitions</li>
                    <li>Cuktural events</li>
                </ul>
                { /* Community-focused event type */}
                <ul>
                    <h2>Community events:</h2>
                    <li>Fundraising events</li>
                    <li>Charity galas</li>
                    <li>Volunteer drives</li>
                    <li>Neighborhood block parties</li>
                    
                </ul>
            </section>
            <section>
                {/*Section to highlight app features or functionalities*/}
            </section>
            <section className="features">
                {/* Features content goes here */}
                <h2>Features</h2>
                {/* List of key platform features */}
                <ul>
                    <li>Easy event creation and management</li>
                    <li>Customizable event templates</li>
                    <li>Guest list management</li>
                    <li>Real-time collaboration</li>
                    <li>Reminderd and notifications</li>
                    </ul>
            </section>
            {/* section to showcase user reviews or testimonials */}
            <section className="testimonials">
                <h2>Testimonials</h2>
                {/* Testimonials content goes here */}
                <div className="testimonial">
                    <p>"Event Planner made organizing my wedding a breeze. Highly recommended!"</p>
                    <p className="author">-Rose Habla</p>
                </div>
                <div className="testimonial">
                    <p>"I use Event planner for all my corporate events. It save me so much time and effort"</p>
                    <p className="author">-Izra Habla</p>
                </div>
            </section>
            { /* Section to provide contact information or a contact form */}
            <section className="contact">
                {/* section heading */}
                <h2>Contact Us</h2>
                {/* Contact form or information goes here */}
                <form>
                    {/* name input Form fields */}
                    <input type="text" placeholder="Name"/>
                    {/* email input Form fields */}
                    <input type="email" placeholder="Email"/>
                    {/* message textarea Form fields */}
                    <textarea placeholder="Message"></textarea>
                    {/* submit button */}
                    <button className="submit-button" type="submit">Send Message</button>
                </form>
            </section>
        </div>
    );
};

export default EventPlanner;
