# PNB Talk
An unofficial Thai conversation practice app for fans. The fanmeet examples are practice material. The synthetic voice does not impersonate an artist.

## Deploy
1. Extract this archive. Keep public/, vercel.json and README.md together at the repository root. The public/audio folder must contain 365 MP3s. Do not upload the ZIP itself.
2. Use GitHub Desktop to commit and push the extracted contents to a new repository. Review your repository visibility.
3. In Vercel, import the repository as a new project. Use Other, keep Root Directory at the repository root and leave the build command empty. Output is public. No dependencies or environment variables are needed.
4. Check access settings before sharing. The original site's private access does not transfer. Test Start practice, the 1 year course and a Listening room clip.

## Local preview
Run python3 -m http.server 8000 --directory public from this folder and open http://localhost:8000.

## Files
- public/index.html contains the layout and styles. main.js handles the lessons, quizzes and progress.
- course.js, fans.js and year.js contain the 73 five-day units. questions.js contains fanmeet listening practice.
- Browser storage is local to each browser and site address. Progress on a previous address does not move to this deployment.
- Thai dialogue playback uses the browser speech synthesis API and requires a Thai voice. Separate listening drills use excerpts from the Foreign Service Institute Thai Basic Course, Volume 1, lessons 1 to 18. Source https://fsi-languages.yojik.eu/languages/FSI/fsi-thai.html
- Font and icon licence notices are in public/font.txt and public/lucide.txt.
