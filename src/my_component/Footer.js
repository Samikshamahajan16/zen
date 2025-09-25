import React from 'react';
import './Footer.css';

export default function Footer() {
    const helplines = [
        { name: "Mental Health ", number: " 1800-599-0019 " },
        
        { name: "Anxiety Help", number: " 800-950-6264" },
        { name: "Suicide Prevention", number: " 9152987821" }
    ];

    return (
         
        <div className="footer">
            {helplines.map((helpline, index) => (
                <div className="helpline-item" key={index}>
                  
                    <span className="helpline-name">{helpline.name}:</span>
                    <a href={`tel:${helpline.number}`} className="helpline-number">{helpline.number}</a>
                </div>
            ))}
        </div>
    );
}
