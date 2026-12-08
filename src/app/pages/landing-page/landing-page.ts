import { Component } from '@angular/core';
import { Hero } from '../../sections/hero/hero';
import { About } from '../../sections/about/about';
import { Skills } from '../../sections/skills/skills';
import { Projects } from '../../sections/projects/projects';
import { Testimonials } from '../../sections/testimonials/testimonials';
import { Contact } from '../../sections/contact/contact';
import { Woodscene } from '../../sections/woodscene/woodscene';

/**
 * Landing page that composes all portfolio sections:
 * hero, about, skills, projects, testimonials, contact and the closing forest scene.
 */
@Component({
  selector: 'app-landing-page',
  imports: [Hero, About, Skills, Projects, Testimonials, Contact, Woodscene],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.scss',
})
export class LandingPage {}
