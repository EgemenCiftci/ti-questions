import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { GenerativeModel, getAI, GoogleAIBackend, getGenerativeModel } from 'firebase/ai';
import { FirebaseApp, initializeApp } from 'firebase/app';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly output: WritableSignal<string | undefined> = signal(undefined);
  private readonly firebaseConfig = {
    apiKey: "AIzaSyCR0pAAtmESTNQOZD7hLvdEmx5U8joduOs",
    authDomain: "ti-questions.firebaseapp.com",
    projectId: "ti-questions",
    storageBucket: "ti-questions.firebasestorage.app",
    messagingSenderId: "999955788524",
    appId: "1:999955788524:web:9983a5d956406272ad6bc9",
    measurementId: "G-C5TD4TH13Z"
  };
  private app?: FirebaseApp;
  private model?: GenerativeModel;

  ngOnInit(): void {
    this.app = initializeApp(this.firebaseConfig);
    const ai = getAI(this.app, { backend: new GoogleAIBackend() });
    this.model = getGenerativeModel(ai, { model: "gemini-3-flash-preview" });
  }

  async submit(prompt: string) {
    this.output.set('Loading...');
    const result = await this.model?.generateContent(prompt);
    const text = result?.response.text();
    this.output.set(text ?? 'No response');
  }
}
