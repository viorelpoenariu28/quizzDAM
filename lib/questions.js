export const questions = [
  {
    id: 1,
    question: "Selectia unui Contact prin intermediul unui obiect de tip Intent se realizeaza prin intermediul actiunii:",
    options: ["ACTION_SELECT", "ACTION_CHOOSE", "ACTION_EDIT", "ACTION_PICK", "ACTION_VIEW"],
    correct: 3
  },
  {
    id: 2,
    question: "Pentru afisarea unui mesaj de informare pentru o durata determinata se utilizeaza clasa:",
    options: ["Toast", "TimePickerDialog", "ProgressDialog", "AlertDialog", "Dialog"],
    correct: 0
  },
  {
    id: 3,
    question: "Tratarea evenimentului Click pentru un obiect de tip View se realizeaza prin:",
    options: [
      "Implementarea interfetei View.OnTouchListener",
      "Implementarea interfetei View.OnClickListener",
      "Implementarea interfetei View.OnKeyListener",
      "Includerea in fisierul XML a atributului android:onClick si implementarea metodei declarate",
      "Includerea in fisierul XML a atributului android:onClick sau implementarea interfetei View.OnClickListener"
    ],
    correct: 4
  },
  {
    id: 4,
    question: "Captarea imaginilor se realizeaza prin intermediul clasei:",
    options: ["ImageRecorder", "ImageCapture", "CameraCapture", "Camera", "MediaRecorder"],
    correct: 3
  },
  {
    id: 5,
    question: "Pentru desenarea folosind gradienti se utilizeaza:",
    options: ["Clasa Bitmap", "Clasa Color", "Clasa Gradient", "Clasele derivate din clasa Shader", "Un vector de obiecte de tip Color"],
    correct: 3
  },
  {
    id: 6,
    question: "Care dintre urmatoarele denumiri nu este valida pentru un fisier de resurse:",
    options: ["Layout_activitate_1.xml", "Layout_activitate1.xml", "Layout_activitate.xml", "layoutActivitate.xml", "layoutactivitate.xml"],
    correct: 3
  },
  {
    id: 7,
    question: "Obtinerea unei referinte la un fisier asociat directorului de date extern aplicatiei se realizeaza cu metoda:",
    options: ["getExternalStorageState()", "getFilesDir()", "getExternalStoragePublicDirectory()", "getExternalFilesDir()", "getRootDirectory()"],
    correct: 3
  },
  {
    id: 8,
    question: "GridView este un:",
    options: [
      "Container dedicat pentru afisarea imaginilor",
      "Container utilizat pentru afisarea tabelara a continutului",
      "Control dedicat utilizat pentru afisarea imaginilor",
      "Control utilizat pentru afisarea tabelara a continutului",
      "Nu exista aceasta clasa"
    ],
    correct: 3
  },
  {
    id: 9,
    question: "Pentru obtinerea coordonatelor de la retele (Wifi, mobile etc) este necesara permisiunea android.permission...:",
    options: ["ACCESS_FINE_LOCATION", "ACCESS_LOCATION", "READ_NETWORK_LOCATION", "ACCESS_NETWORK_LOCATION", "ACCESS_COARSE_LOCATION"],
    correct: 4
  },
  {
    id: 10,
    question: "Interfata grafica:",
    options: [
      "Se implementeaza doar prin fisiere XML",
      "Se implementeaza doar in limbajul C++",
      "Se implementeaza doar cu editorul vizual dedicat",
      "Se implementeaza doar prin cod",
      "Se implementeaza atat prin cod cat si prin fisiere XML"
    ],
    correct: 4
  },
  {
    id: 11,
    question: "Transmiterea unui mesaj global cu prioritate se realizeaza cu metoda:",
    options: ["sendBroadcast()", "sendPriorityBroadcast()", "sendOrderedIntent()", "sendOrderedBroadcast()", "sendPriorityIntent()"],
    correct: 3
  },
  {
    id: 12,
    question: "Pentru accesul la retea este necesara includerea permisiunii:",
    options: ["CALL_PHONE", "INTERNET", "ETHERNET", "NETWORK", "WIFI"],
    correct: 1
  },
  {
    id: 13,
    question: "Se considera o activitate care include fragmentul A. Acesta este inlocuit cu fragmentul B printr-o tranzactie. Care este comportamentul la apasarea tastei Back:",
    options: [
      "Se revine la fragmentul A daca a fost apelata metoda addToBackStack() inainte de comiterea tranzactiei",
      "Se revine tot timpul la fragmentul A",
      "Se revine tot timpul la activitatea anterioara",
      "Se revine la fragmentul A daca a fost apelata metoda startActivity() inainte de comiterea tranzactiei",
      "Fragmentul B ramane afisat in permanenta"
    ],
    correct: 0
  },
  {
    id: 14,
    question: "Orice activitate trebuie declarata si in fisierul:",
    options: [
      "Xml asociat din directorul res/menu",
      "Java asociat din directorul gen",
      "AndroidManifest.xml",
      "Xml asociat din directorul res/layout",
      "Xml asociat din directorul res/drawable"
    ],
    correct: 2
  },
  {
    id: 15,
    question: "Pentru desenarea unei linii se apeleaza metoda drawLine() din clasa:",
    options: ["Paint", "Canvas", "Color", "Path", "Shader"],
    correct: 1
  },
  {
    id: 16,
    question: "Pentru selectia unor inregistrari dintr-o tabela SQLite se poate utiliza una din metodele din clasa SQLiteDatabase:",
    options: ["execSql() sau query()", "execSql() sau select()", "rawQuery() sau query()", "rawSelect() sau select()", "rawQuery() sau select()"],
    correct: 2
  },
  {
    id: 17,
    question: "Pentru partajarea datelor intre aplicatii se implementeaza o clasa derivata din ContentProvider. Care metoda nu este specifica acesteia:",
    options: ["Update()", "Query()", "Insert()", "Delete()", "Erase()"],
    correct: 4
  },
  {
    id: 18,
    question: "Pentru deschiderea navigatorului Web se initializeaza un Intent cu actiunea:",
    options: ["ACTION_DIAL", "ACTION_CALL", "ACTION_VIEW", "ACTION_EDIT", "ACTION_PICK"],
    correct: 2
  },
  {
    id: 19,
    question: "Serviciile locale sunt initializate prin metoda:",
    options: ["bindService()", "startService()", "start()", "bind()", "startSelf()"],
    correct: 1
  },
  {
    id: 20,
    question: "Pentru detectarea miscarii dispozitivului mobil pe cele 3 axe se utilizeaza senzorul de tip:",
    options: ["Proximitate", "GPS (Global Positioning System)", "Accelerometru", "Ambiental", "Magnetometru (busola)"],
    correct: 2
  },
  {
    id: 21,
    question: "Clasa FragmentTransaction este responsabila cu:",
    options: [
      "Interactiunea cu fragmentele in cadrul activitatilor",
      "Operatii cu fragmente (adaugare, stergere, inlocuire)",
      "Gestionarea fragmentelor din cadrul activitatilor",
      "Efecte de animatie in trecerea la un nou fragment",
      "Definirea fragmentelor (clasa de baza pentru fragmente)"
    ],
    correct: 1
  },
  {
    id: 22,
    question: "In timpul ciclului de viata al unei activitati, prima metoda asociata este:",
    options: ["onInit()", "onStart()", "onResume()", "onRestart()", "onCreate()"],
    correct: 4
  },
  {
    id: 23,
    question: "Inserarea unei inregistrari intr-o tabela dintr-o baza de date SQLiteDatabase se realizeaza prin apelul:",
    options: [
      "Metodei insert() sau al metodei execSQL()",
      "Doar al metodei insert()",
      "Metodei insert() sau al metodei rawQuery()",
      "Doar al metodei rawQuery()",
      "Doar al metodei execSQL()"
    ],
    correct: 0
  },
  {
    id: 24,
    question: "Accesul la activitatile personale programate (calendar) se realizeaza prin clasa:",
    options: ["Contacts", "CalendarContract", "Calendar", "ContactsCalendar", "Activity"],
    correct: 1
  },
  {
    id: 25,
    question: "In directorul ... asociat pachetului aplicatiei, fisierele pot fi organizate in directoare:",
    options: ["res/layout", "res/raw", "res/xml", "assets", "res/drawable"],
    correct: 3
  },
  {
    id: 26,
    question: "Aplicatiile de tip Widget nu:",
    options: [
      "Ruleaza in procesul aplicatiei gazda",
      "Folosesc obiecte de tip RemoteView pentru afisarea interfetei utilizator",
      "Sunt aplicatii de sine statatoare",
      "Include ferestre care sunt atasate ecranului",
      "Nu pot fi dezvoltate de programatori independenti, ci sunt doar aplicatii de sistem"
    ],
    correct: 4
  },
  {
    id: 27,
    question: "In fisierele XML din directorul res/layout componentele vizuale au obligatoriu proprietatile:",
    options: [
      "android:id, android:width, android:height",
      "android:id si android:layout_gravity",
      "android:layout_width si android:layout_height",
      "android:height si android:width",
      "android:id, android:layout_width si android:layout_height"
    ],
    correct: 2
  },
  {
    id: 28,
    question: "Pentru descarcarea fisierelor se poate utiliza serviciul de sistem:",
    options: ["Download", "downloadManager", "downloadMaster", "downloadService", "downloadSystem"],
    correct: 1
  },
  {
    id: 29,
    question: "Proprietatile unui control nu pot fi modificate prin:",
    options: [
      "Intermediul parametrului metodei postDelayed(Runnable, long) din clasa View",
      "Metoda run() din clasa Thread",
      "Intermediul parametrului metodei post(Runnable) din clasa View",
      "Metoda postExecute(...) din clasa AsyncTask",
      "Intermediul parametrului metodei runOnUIThread(Runnable) din clasa Activity"
    ],
    correct: 1
  },
  {
    id: 30,
    question: "Pentru ocuparea intregului spatiu ramas liber de 3 controale de tip TextView dintr-un container de tip LinearLayout, acestea necesita includerea atributului:",
    options: [
      "Gravity, cu valoarea 1 pentru fiecare control",
      "Layout_width cu valoarea 1 pentru fiecare control",
      "Layout_weight, cu valoarea 1 pentru fiecare control",
      "Layout_height, cu valoarea 1 pentru fiecare control",
      "Layout_gravity, cu valoarea 1 pentru fiecare control"
    ],
    correct: 2
  },
  {
    id: 31,
    question: "Clasa Handler se utilizeaza:",
    options: [
      "Pentru transmiterea si prelucrarea fisierelor prin intermediul identificatorilor acestora",
      "Pentru transmiterea si prelucrarea de obiecte de tip Thread",
      "Pentru transmiterea si prelucrarea bazelor de date prin intermediul identificatorilor acestora",
      "Pentru transmiterea si prelucrarea de obiecte de tip Message si Runnable",
      "Pentru transmiterea si prelucrarea resurselor prin intermediul identificatorilor acestora"
    ],
    correct: 3
  },
  {
    id: 32,
    question: "Pentru afisarea pictogramei asociate, optiunile de meniu trebuie sa includa atributul android:...:",
    options: [
      "Icon si sa fie afisate in bara de actiune",
      "Drawable",
      "Icon",
      "Drawable si sa fie afisate in bara de actiune",
      "Image"
    ],
    correct: 0
  },
  {
    id: 33,
    question: "Activitatile, derivate din clasa Activity sunt:",
    options: [
      "Utilizate pentru tratarea evenimentelor",
      "Asociate ferestrelor aplicatiilor Android",
      "Asemanatoare evenimentelor",
      "Componente vizuale de tip View",
      "Clase abstracte"
    ],
    correct: 1
  },
  {
    id: 34,
    question: "Uzual, pentru afisarea unei singure componente vizuale la un moment dat se utilizeaza containerul:",
    options: ["FrameLayout", "LinearLayout", "RelativeLayout", "TableLayout", "GridLayout"],
    correct: 0
  },
  {
    id: 35,
    question: "Aplicatiile Android sunt:",
    options: [
      "Aplicatii Java compatibile Java SE",
      "Aplicatii Java incompatibile cu Java SE",
      "Aplicatii Java compatibile Windows",
      "Aplicatii Java compatibile Java EE",
      "Aplicatii C++ incompatibile Java"
    ],
    correct: 1
  },
  {
    id: 36,
    question: "Accesul la informatiile personale (contacte si calendar) se realizeaza prin intermediul:",
    options: [
      "Unor clase dedicate, implementate specific",
      "Colectiilor dinamice de date",
      "Furnizorilor de continut (Content Provider)",
      "Fisierelor",
      "Bazelor de date"
    ],
    correct: 2
  },
  {
    id: 37,
    question: "In cadrul oricarei metode dintr-o clasa derivata din clasa Activity, this poate fi utilizat pentru tipul:",
    options: ["Context", "Intent", "Application", "ViewGroup", "View"],
    correct: 0
  },
  {
    id: 38,
    question: "In cod, pentru initializarea unei componente vizuale definita in fisierul XML, se foloseste metoda:",
    options: ["getViewById()", "findViewById()", "findViewByName()", "findControlByName()", "findControlById()"],
    correct: 1
  },
  {
    id: 39,
    question: "Pentru restaurarea starii unei activitati se foloseste parametrul de tip Bundle din:",
    options: [
      "Metoda onRestoreInstanceState()",
      "Metoda onCreate() sau onSaveInstanceState()",
      "Metoda onCreate() sau onRestoreInstanceState()",
      "Metoda onSaveInstanceState()",
      "Metoda onCreate()"
    ],
    correct: 2
  },
  {
    id: 40,
    question: "Implementarea actiunii implicite de interactiune cu un obiect de tip Button se realizeaza prin interfata:",
    options: ["View.OnClickListener", "View.OnLongClickListener", "View.OnTouchListener", "View.OnMouseListener", "View.OnKeyListener"],
    correct: 0
  },
  {
    id: 41,
    question: "Ferestrele de tip AlertDialog sunt create:",
    options: [
      "Prin intermediul clasei AlertDialog.Builder",
      "Prin intermediul metodei statice getInstance() din clasa AlertDialog",
      "Nu exista astfel de ferestre",
      "Direct, prin constructorul clasei",
      "Prin intermediul clasei DialogBuilder"
    ],
    correct: 0
  },
  {
    id: 42,
    question: "Rezultatul selectiei dintr-o activitate poate fi preluat in activitatea sursa in metoda cu apel invers:",
    options: ["onActivityResult()", "onActivityResume()", "onUpdated()", "onReceived()", "onStart()"],
    correct: 0
  },
  {
    id: 43,
    question: "Care tip de harta nu este valid?",
    options: ["normal", "hybrid", "terrain", "Native", "satellite"],
    correct: 3
  },
  {
    id: 44,
    question: "Pentru selectia unui element dintr-un control de tip Spinner se implementeaza metoda din interfata specifica:",
    options: ["onItemSelected()", "onElementClick()", "onElementSelected()", "onItemClick()", "onClick()"],
    correct: 0
  },
  {
    id: 45,
    question: "Pentru lucru dinamic cu fragmente, in fisierul layout, containerul asociat va fi de tip:",
    options: ["layout_frame", "layout_fragment", "fragment", "layout_content", "frame_layout"],
    correct: 2
  },
  {
    id: 46,
    question: "Pe ce nucleu (kernel) se bazeaza platforma Android?",
    options: ["Windows NT", "Linux", "Apple OS", "MS-DOS", "Unix"],
    correct: 1
  },
  {
    id: 47,
    question: "Initializarea unui obiect de tip HttpConnection se realizeaza:",
    options: [
      "Prin intermediul metodei openHttpConnection() din clasa URL",
      "Prin intermediul constructorului clasei",
      "Prin intermediul metodei statice getInstance() din cadrul clasei",
      "Prin intermediul metodei openConnection() din clasa URL",
      "Prin intermediul metodei openHttpConnection din clasa URLConnection"
    ],
    correct: 3
  },
  {
    id: 48,
    question: "Initializarea unui obiect din fisierul JSON se realizeaza cu ajutorul metodei:",
    options: ["getJSONObject()", "getObject()", "getObjectFromJSON()", "getJSONArray()", "parseJSON()"],
    correct: 0
  },
  {
    id: 49,
    question: "Care este coloana care trebuie selectata cand se utilizeaza un obiect de tipul SimpleCursorAdapter?",
    options: ["_id", "_name", "_count", "niciun raspuns", "id"],
    correct: 0
  },
  {
    id: 50,
    question: "Un utilizator poate interactiona cu o activitate dupa apelul metodei cu apel invers:",
    options: ["onResume()", "onPause()", "onDestroy()", "onCreate()", "onStart()"],
    correct: 0
  },
  {
    id: 51,
    question: "In clasa AsyncTask metoda care NU se executa in firul principal de executie:",
    options: ["onProgressUpdate()", "Toate metodele se executa in firul principal", "doInBackground()", "onPreExecute()", "onPostExecute()"],
    correct: 2
  },
  {
    id: 52,
    question: "La prelucrarea fisierelor XML prin intermediul bibliotecii XML Pull:",
    options: [
      "Evenimentele sunt tratate prin functii cu apel invers",
      "Evenimentele sunt tratate imediat",
      "Evenimentele sunt gestionate prin noduri intr-o lista",
      "Evenimentele sunt prelucrate relativ",
      "Se genereaza o structura ierarhica in memorie"
    ],
    correct: 1
  },
  {
    id: 53,
    question: "Care sablon este folosit de catre adaptorul AutoCompleteTextView:",
    options: ["simple_list_item_1", "simple_spinner_item", "simple_selectable_list_item", "simple_dropdown_item_1line", "simple_list_item_single_choice"],
    correct: 3
  },
  {
    id: 54,
    question: "Doua controale TextView nu pot avea simultan acelasi parinte daca acesta este un container de tip:",
    options: ["AbsoluteLayout", "LinearLayout", "RelativeLayout", "ScrollView", "TableLayout"],
    correct: 3
  },
  {
    id: 55,
    question: "Pentru utilizarea unui fisier de proprietati personalizat (numele este furnizat de programator) se utilizeaza metoda:",
    options: ["getSharedPreferencesFile()", "getDefaultSharedPreferences()", "getPreferences()", "getSharedPreferences()", "getPreferencesFile()"],
    correct: 3
  },
  {
    id: 56,
    question: "Pentru afisarea unei activitati se apeleaza metoda din clasa Context:",
    options: ["startActivity()", "showActivity()", "activityShow()", "show()", "displayActivity()"],
    correct: 0
  },
  {
    id: 57,
    question: "Includerea de elemente cu imagini asociate intr-un control de tip lista (Spinner, ListView etc) se realizeaza prin intermediul unui adaptor:",
    options: [
      "Nu se pot implementa astfel de liste",
      "De tip SimpleAdapter",
      "Personalizat (CustomAdapter)",
      "De tip SimpleCursorAdapter",
      "De tip ArrayAdapter"
    ],
    correct: 2
  },
  {
    id: 58,
    question: "Obiectele de tip Canvas sunt disponibile:",
    options: [
      "Doar asociate unui obiect de tip Bitmap",
      "Ca parametru in metoda onDraw() din clasa View sau asociate unui obiect de tip Bitmap",
      "Doar ca parametru in metoda onDraw() din clasa View",
      "Nu exista obiecte de acest tip",
      "Oricand, prin constructor fara parametri"
    ],
    correct: 1
  },
  {
    id: 59,
    question: "La utilizarea Firebase Realtime Database intr-o aplicatie Android, initializarea si referirea bazei de date se realizeaza prin intermediul clasei:",
    options: ["FirebaseDatabase", "Database", "FirebaseReference", "DatabaseReference", "FirestoreDatabase"],
    correct: 0
  },
  {
    id: 60,
    question: "Care este locatia unde sunt salvate fisierele de tip SharedPreferences?",
    options: ["Cache memory", "Internal Storage", "External Storage", "niciun raspuns", "SD Card"],
    correct: 1
  },
  {
    id: 61,
    question: "Pentru dimensiunile independente de densitate se foloseste unitatea de masura:",
    options: ["pt", "mm", "in", "dp", "px"],
    correct: 3
  },
  {
    id: 62,
    question: "In vederea referirii unei componente vizuale in cod, in fisierul XML aceasta va include atributul:",
    options: ["android:id", "android:key", "android:text", "x:id", "android:name"],
    correct: 0
  },
  {
    id: 63,
    question: "Obiectul Intent initializat astfel: Intent intent = new Intent(this, ActivityDespre.class) este un mesaj:",
    options: ["implicit", "de tip serviciu", "initializat gresit", "explicit", "null"],
    correct: 3
  },
  {
    id: 64,
    question: "Controlul care permite selectarea unei valori dintr-un interval este:",
    options: ["ProgressBar", "SeekBar", "Button", "ActionBar", "Switch"],
    correct: 1
  },
  {
    id: 65,
    question: "Platforma Firebase pune la dispozitie urmatoarele baze de date ce pot fi utilizate in aplicatiile mobile:",
    options: [
      "RealtimeDatabase si Cloud Firebase",
      "Realtime Firestore si Cloud Firestore",
      "Realtime Database si Cloud Storage",
      "Cloud Database si Cloud Storage",
      "Realtime Database si Cloud Firestore"
    ],
    correct: 4
  },
  {
    id: 66,
    question: "Care este locatia unde sunt salvate fisierele de tip SharedPreferences?",
    options: ["memoria interna volatila", "memoria interna persistenta", "niciun raspuns", "memoria externa persistenta"],
    correct: 1
  },
  {
    id: 67,
    question: "Afisarea paginilor HTML in cadrul unei aplicatii se realizeaza prin intermediul controlului:",
    options: ["WebViewControl", "ViewBrowser", "HTMLView", "WebView", "BrowserView"],
    correct: 3
  },
  {
    id: 68,
    question: "Pentru afisarea unui mesaj de informare pentru o durata nedeterminata NU se utilizeaza clasa:",
    options: ["TimePickerDialog", "Dialog", "Toast", "AlertDialog", "ProgressDialog"],
    correct: 2
  },
  {
    id: 69,
    question: "Serviciile:",
    options: [
      "Ruleaza in paralel cu firul principal de executie si au interfata grafica",
      "Ruleaza in paralel cu firul principal de executie si pot avea interfata grafica",
      "Ruleaza in firul principal de executie",
      "Nu exista pe platforma Android",
      "Ruleaza in paralel cu firul principal de executie si nu au interfata grafica"
    ],
    correct: 4
  },
  {
    id: 70,
    question: "Pentru deschiderea unei aplicatii de vizualizare a fisierelor PDF se initializeaza un obiect de tip Intent cu actiunea:",
    options: ["ACTION_PICK", "ACTION_CALL", "ACTION_VIEW", "ACTION_DIAL", "ACTION_EDIT"],
    correct: 2
  },
  {
    id: 71,
    question: "Ce metoda este utilizata pentru a executa tranzactiile cu fragmente?",
    options: ["commit()", "replace()", "add()", "execute()", "apply()"],
    correct: 0
  },
  {
    id: 72,
    question: "Care este ordinea de apel a metodelor din ciclul de viata al activitatilor?",
    options: [
      "onCreate() -> onStart() -> onActivityStarted() -> onResume() -> onPause() -> onStop() -> onActivityDestroy() -> onDestroy()",
      "onCreate() -> onStart() -> onResume() -> onPause() -> onStop() -> onDestroy()",
      "onCreate() -> onStart() -> onPause() -> onResume() -> onStop() -> onDestroy()",
      "onCreate() -> onStart() -> onActivityStarted() -> onStop() -> onRestart() -> onDestroy()",
      "niciun raspuns din cele prezentate"
    ],
    correct: 1
  },
  {
    id: 73,
    question: "Care este metoda utilizata pentru terminarea unei activitati Android?",
    options: ["finish()", "stopSelf()", "nici un raspuns din cele prezentate", "endActivity(int requestCode)", "kill()"],
    correct: 0
  },
  {
    id: 74,
    question: "Un control de tip AutoCompleteTextView se initializeaza:",
    options: [
      "Direct, cu un singur sir de caractere",
      "De catre utilizator, prin introducerea sugestiilor",
      "Direct, cu o lista de siruri de caractere",
      "Prin intermediul unui adaptor",
      "Prin constructor fara parametri"
    ],
    correct: 3
  },
  {
    id: 75,
    question: "Un obiect JSON este initializat corect prin metoda getJSONArray() daca in fisierul JSON acesta este:",
    options: ["despartit prin :", "incadrat de { si }", "incadrat de < si >", "incadrat de [ si ]", "incadrat de ( si )"],
    correct: 3
  },
  {
    id: 76,
    question: "Care este sistemul de generare a unui build folosit de Android Studio?",
    options: ["Gradle", "Maven", "niciun raspuns", "Ant", "Make"],
    correct: 0
  },
  {
    id: 77,
    question: "Directorul care permite includerea oricarui tip de fisier si referirea acestuia prin intermediul unui identificator de resursa:",
    options: ["res/raw", "assets", "res/drawable", "res/xml", "res/layout"],
    correct: 0
  },
  {
    id: 78,
    question: "Din cod, accesul la resursele de tip string (res/values) se realizeaza prin metoda din clasa Resources:",
    options: ["getStringArray()", "getStringValue()", "getString()", "getColor()", "getTextArray()"],
    correct: 2
  },
  {
    id: 79,
    question: "Care este formatul unui fisier SharedPreferences?",
    options: ["Binary", "JSON", "XML", "Text", "Properties"],
    correct: 2
  },
  {
    id: 80,
    question: "Clasa Intent nu se utilizeaza pentru:",
    options: ["transmitere mesaje de sistem", "invocare de activitati", "desenare controale", "partajare date", "invocare de servicii"],
    correct: 2
  },
  {
    id: 81,
    question: "Care este actiunea specifica unui mesaj (Intent) pentru a apela un anumit numar de telefon?",
    options: ["ACTION_PHONE", "ACTION_CALL", "ACTION_DIAL", "ACTION_RING", "ACTION_VIEW"],
    correct: 2
  },
  {
    id: 82,
    question: "Nu este tip de data suportat direct de catre SQLite:",
    options: ["INTEGER", "BLOB", "TEXT", "REAL", "DATETIME"],
    correct: 4
  },
  {
    id: 83,
    question: "La prelucrarea fisierelor XML prin intermediul bibliotecii XML Pull:",
    options: [
      "Se genereaza o structura ierarhica in memorie",
      "Evenimentele sunt tratate prin functii cu apel invers",
      "Evenimentele sunt tratate imediat",
      "Are loc parcurgerea secventiala a documentului XML",
      "Nu este disponibila pe platforma Android"
    ],
    correct: 2
  },
  {
    id: 84,
    question: "Specific prelucrarii fisierelor XML prin DOM este:",
    options: [
      "Se genereaza o structura ierarhica in memorie",
      "Evenimentele sunt tratate prin functii cu apel invers",
      "Evenimentele sunt tratate imediat",
      "Are loc parcurgerea secventiala a documentului XML",
      "Nu este disponibila pe platforma Android"
    ],
    correct: 0
  },
  {
    id: 85,
    question: "Parametrii generici ai clasei AsyncTask<param1, param2, param3> se regasesc ca tipuri de date (in aceeasi ordine) in metodele:",
    options: [
      "doInBackground(), onProgressUpdate() si onPostExecute()",
      "onPreExecute(), doInBackground() si onPostExecute()",
      "onPreExecute(), onPostExecute() si doInBackground()",
      "doInBackground(), onPreExecute() si onPostExecute()",
      "onPreExecute(), onProgressUpdate() si onPostExecute()"
    ],
    correct: 0
  },
  {
    id: 86,
    question: "Pentru afisarea unei optiuni de meniu in bara de actiune (ActionBar) se utilizeaza:",
    options: [
      "atributul showItem cu valoarea always",
      "atributul showOnActionBar cu valoarea always",
      "atributul showAsAction cu valoarea always",
      "atributul showMenuItem cu valoarea always",
      "atributul showAlways cu valoarea true"
    ],
    correct: 2
  },
  {
    id: 87,
    question: "Care este firul de executie pe care ruleaza metoda doInBackground()?",
    options: ["Main Thread", "UI Thread", "niciun raspuns", "Background Thread", "Worker Thread"],
    correct: 3
  },
  {
    id: 88,
    question: "In metoda setARGB(a, r, g, b) din clasa Paint, parametrul a de tip int reprezinta:",
    options: ["nivelul de auriu", "nivelul de argintiu", "nivelul de albastru", "nivelul de alb", "nivelul de transparenta"],
    correct: 4
  },
  {
    id: 89,
    question: "Pentru a transmite un obiect de tip Student {id, nume, prenume} intre doua activitati intr-un obiect de tip Bundle, clasa trebuie:",
    options: [
      "Sa implementeze interfata Parcelable",
      "Nu trebuie implementata nici o interfata",
      "Sa implementeze interfata Serializable",
      "Sa implementeze interfata Comparable",
      "Sa implementeze interfata Parcelable sau Serializable"
    ],
    correct: 4
  },
  {
    id: 90,
    question: "Pentru pozitionarea pe ecran a unui mesaj de tip Toast se utilizeaza metoda:",
    options: ["setPosition()", "setGravity()", "setLeftTop()", "setAnchor()", "setXY()"],
    correct: 1
  },
  {
    id: 91,
    question: "Pentru afisarea unor obiecte de tip String dintr-o colectie de date prin intermediul unei componente de tip Spinner sau ListView se utilizeaza un adaptor de tipul:",
    options: ["CursorAdapter", "SimpleCursorAdapter", "ListAdapter", "StringAdapter", "ArrayAdapter"],
    correct: 4
  },
  {
    id: 92,
    question: "O activitate este partial vizibila dupa apelul metodei:",
    options: ["onSemiHide()", "onResume()", "onStart()", "onPause()", "onHide()"],
    correct: 3
  },
  {
    id: 93,
    question: "Uzual, pentru afisarea unei singure componente vizuale la un moment dat se utilizeaza containerul:",
    options: ["LinearLayout", "GridLayout", "RelativeLayout", "FrameLayout", "TableLayout"],
    correct: 3
  },
  {
    id: 94,
    question: "Ce metoda este folosita pentru dezabonarea de la un BroadcastReceiver?",
    options: ["uninstallReceiver()", "unregisterReceiver()", "unlinkReceiver()", "removeReceiver()", "detachReceiver()"],
    correct: 1
  },
  {
    id: 95,
    question: "Pentru stocarea persistenta a datelor de forma <cheie, valoare> se utilizeaza obiecte dedicate de tipul:",
    options: ["Map", "File", "SharedPreferences", "SQLiteDatabase", "HashMap"],
    correct: 2
  },
  {
    id: 96,
    question: "Tratarea evenimentelor generate de selectia optiunilor din meniurile principale se realizeaza in cadrul metodei cu apel invers:",
    options: ["onCreateOptionsMenuItem()", "onOptionsMenuItemSelected()", "registerForContextMenu()", "onOptionsItemSelected()", "onContextItemSelected()"],
    correct: 3
  },
  {
    id: 97,
    question: "La actualizarea structurii bazei de date, care este proprietatea ce trebuie modificata?",
    options: ["level", "nici o proprietate", "iteration", "version", "stage"],
    correct: 3
  },
  {
    id: 98,
    question: "Intr-un proiect Android, fisierul R.java:",
    options: [
      "include definitia resurselor de tip macheta",
      "nu exista",
      "este un fisier generat si contine identificatorii de resurse utilizator",
      "poate fi creat de utilizator",
      "este un fisier generat si contine identificatorii de resurse sistem existente"
    ],
    correct: 2
  },
  {
    id: 99,
    question: "Cum se transfera datele intre doua activitati Android?",
    options: [
      "Cu ajutorul obiectului de tip Bundle asociat obiectului de tip Intent folosit la invocarea activitatii",
      "Prin intermediul proprietatii BindingContext",
      "Prin intermediul unui control de tip EditText",
      "Nici un raspuns din cele prezentate",
      "Folosind obligatoriu o componenta de tip serviciu"
    ],
    correct: 0
  },
  {
    id: 100,
    question: "Pentru desenarea unui contur dreptunghiular se apeleaza metoda:",
    options: ["rectangle()", "paintRect()", "paintRectangle()", "drawRect()", "drawRectangle()"],
    correct: 3
  },
  {
    id: 101,
    question: "Proprietatile unui control nu pot fi modificate direct:",
    options: [
      "In metoda postExecute(...) din clasa AsyncTask",
      "In metoda run() din clasa Thread, rulata intr-un alt fir de executie",
      "Prin intermediul parametrului metodei post(Runnable) din clasa View",
      "Prin intermediul parametrului metodei runOnUiThread(Runnable) din clasa Activity",
      "Prin intermediul parametrului metodei postDelayed(Runnable, long) din clasa View"
    ],
    correct: 1
  },
  {
    id: 102,
    question: "Uzual, pictogramele asociate unei aplicatii se stocheaza in directorul:",
    options: ["res/icons", "res/raw", "res/anim", "res/drawable", "res/bitmaps"],
    correct: 3
  },
  {
    id: 103,
    question: "Orice activitate trebuie declarata si in fisierul:",
    options: [
      "Java asociat din directorul gen",
      "Xml asociat din directorul res/menu",
      "Xml asociat din directorul res/layout",
      "AndroidManifest.xml",
      "Xml asociat din directorul res/drawable"
    ],
    correct: 3
  },
  {
    id: 104,
    question: "Interfata grafica cu utilizatorul:",
    options: [
      "Se implementeaza atat prin cod cat si prin fisiere XML",
      "Se implementeaza doar prin fisiere XML",
      "Se implementeaza doar cu editorul vizual dedicat",
      "Se implementeaza doar prin cod",
      "Se implementeaza doar in limbajul C++"
    ],
    correct: 0
  },
  {
    id: 105,
    question: "Care este adnotarea Room utilizata pentru declararea metodelor de operare asupra datelor unei tabele?",
    options: ["@CRUD", "@Dao", "@Table", "@Entity", "@Database"],
    correct: 1
  },
  {
    id: 106,
    question: "Adnotarea Room utilizata pentru omiterea unui camp dintr-o clasa asociata unei tabele este:",
    options: ["@NotImportant", "@Transient", "@Omit", "@Ignore", "@Forget"],
    correct: 3
  },
  {
    id: 107,
    question: "Serviciul pentru determinarea pozitiei geografice este accesat printr-un obiect de tip:",
    options: ["LocationManager", "PositionManager", "LocationService", "MapFragment", "GoogleMaps"],
    correct: 0
  },
  {
    id: 108,
    question: "Ce clasa trebuie sa mosteneasca un adaptor personalizat?",
    options: ["ArrayListAdapter", "BaseAdapter", "niciun raspuns", "ListViewAdapter", "CustomAdapter"],
    correct: 1
  },
  {
    id: 109,
    question: "In cadrul prelucrarii fisierelor XML prin intermediul bibliotecii SAX:",
    options: [
      "Elementele sunt gestionate prin liste de noduri",
      "Fisierele se convertesc mai intai la formatul JSON",
      "Evenimentele sunt tratate prin functii cu apel invers",
      "Evenimentele sunt tratate imediat",
      "Se genereaza o structura ierarhica in memorie"
    ],
    correct: 2
  },
  {
    id: 110,
    question: "Este componenta a aplicatiilor Android:",
    options: ["Activity", "Service", "Broadcast receiver", "Content Provider", "Toate variantele de mai sus"],
    correct: 4
  },
  {
    id: 111,
    question: "Pentru definirea unui dispozitiv virtual se utilizeaza instrumentul:",
    options: ["SDK Manager", "AVD Manager", "Intel HAXM", "USB Manager", "Device Manager"],
    correct: 1
  },
  {
    id: 112,
    question: "Pentru dezvoltarea aplicatiilor Android folosind Android Studio, NU se poate utiliza limbajul de programare:",
    options: ["Java", "Kotlin", "JavaScript", "C++", "Dart"],
    correct: 2
  },
  {
    id: 113,
    question: "Permisiunile necesare unei aplicatii Android sunt adaugate in fisierul:",
    options: ["build.gradle", "AndroidManifest.xml", "strings.xml", "MainActivity.java", "R.java"],
    correct: 1
  },
  {
    id: 114,
    question: "Un container de tip LinearLayout permite adaugarea componentelor:",
    options: [
      "Doar pe verticala",
      "Doar pe orizontala",
      "Pe verticala sau orizontala",
      "In forma de grid",
      "Relativ la alte componente"
    ],
    correct: 2
  },
  {
    id: 115,
    question: "Nu este componenta a aplicatiilor Android:",
    options: ["Activity", "Service", "Intent", "Content Provider", "Broadcast Receiver"],
    correct: 2
  },
  {
    id: 116,
    question: "Initializarea meniului asociat unei activitati se realizeaza in cadrul metodei:",
    options: ["onCreate()", "onCreateOptionsMenu()", "onOptionsItemSelected()", "onMenuCreated()", "onStart()"],
    correct: 1
  },
  {
    id: 117,
    question: "Asocierea interfetei unei activitati se realizeaza prin apelul metodei:",
    options: ["setView()", "setContentView()", "setLayout()", "setInterface()", "setActivityView()"],
    correct: 1
  },
  {
    id: 118,
    question: "Apelul Toast.makeText(this, \"Mesaj\", Toast.LENGTH_LONG) efectuat in cadrul metodei onCreate() dintr-o activitate:",
    options: [
      "Afiseaza un mesaj imediat",
      "Produce o eroare",
      "Nu va produce nici un rezultat vizibil",
      "Afiseaza un mesaj dupa terminarea metodei onCreate()",
      "Afiseaza un mesaj permanent"
    ],
    correct: 2
  },
  {
    id: 119,
    question: "Intr-o baza de date Firebase Realtime Database, cheia primara se defineste:",
    options: [
      "Ca un camp special cu adnotare @PrimaryKey",
      "Automat de catre Firebase",
      "Nu exista aceasta posibilitate de definire",
      "In fisierul de configurare",
      "Prin metoda setPrimaryKey()"
    ],
    correct: 2
  },
  {
    id: 120,
    question: "Pentru accesul la retea dintr-o aplicatie Android este necesara includerea permisiunii:",
    options: ["NETWORK_ACCESS", "INTERNET", "WEB_ACCESS", "NETWORK", "NET_PERMISSION"],
    correct: 1
  },
  {
    id: 121,
    question: "Putem avea fragmente intr-o aplicatie doar daca avem minim:",
    options: [
      "Doua activitati",
      "O activitate care sa fie parintele acelui fragment",
      "Un serviciu",
      "Trei activitati",
      "Un content provider"
    ],
    correct: 1
  },
  {
    id: 122,
    question: "Pentru incarcarea unui fisier XML aferent unui meniu folosim clasa:",
    options: ["XMLParser", "MenuInflater", "LayoutInflater", "MenuLoader", "XMLLoader"],
    correct: 1
  },
  {
    id: 123,
    question: "Pentru crearea unui fragment trebuie sa extindem clasa:",
    options: ["Activity", "Fragment", "View", "FragmentActivity", "AppCompatActivity"],
    correct: 1
  },
  {
    id: 124,
    question: "Salvarea modificarilor realizate prin intermediul unui FragmentTransaction sunt salvate prin apelul metodei:",
    options: ["save()", "commit()", "apply()", "execute()", "finish()"],
    correct: 1
  },
  {
    id: 125,
    question: "Tratarea evenimentului de Click pe un Item al listei afisate intr-un ListView se realizeaza in cadrul metodei:",
    options: ["onClick()", "onItemClick()", "onListItemClick()", "onItemClickListener()", "onClickItem()"],
    correct: 1
  },
  {
    id: 126,
    question: "Un constructor al unui adapter trebuie sa primeasca obligatoriu ca parametru:",
    options: [
      "Lista de date",
      "Contextul curent al aplicatiei",
      "Layout-ul item-ului",
      "Numarul de elemente",
      "Tipul datelor"
    ],
    correct: 1
  },
  {
    id: 127,
    question: "Metoda getItem() din clasa BaseAdapter returneaza:",
    options: [
      "Numarul total de elemente",
      "Elementul de pe o anumita pozitie din lista primita",
      "View-ul pentru afisare",
      "ID-ul elementului",
      "Pozitia elementului"
    ],
    correct: 1
  },
  {
    id: 128,
    question: "Un View de tipul ListView este folosit pentru:",
    options: [
      "Afisarea unui singur element",
      "Afisarea mai multor elemente dintr-o lista",
      "Afisarea unei imagini",
      "Afisarea unui text",
      "Afisarea unui buton"
    ],
    correct: 1
  },
  {
    id: 129,
    question: "DatePicker este un View folosit pentru:",
    options: [
      "Afisarea orei curente",
      "Afisarea si selectarea unei date calendaristice",
      "Afisarea unui calendar complet",
      "Setarea unui alarm",
      "Afisarea unui cronometru"
    ],
    correct: 1
  },
  {
    id: 130,
    question: "Ce tip de View folosim pentru a permite utilizatorului sa introduca text:",
    options: ["TextView", "EditText", "InputView", "TextInput", "TextBox"],
    correct: 1
  },
  {
    id: 131,
    question: "Sistemul de operare Android este bazat pe:",
    options: ["Windows kernel", "Kernelul de Linux", "macOS kernel", "Unix kernel", "Proprietary kernel"],
    correct: 1
  },
  {
    id: 132,
    question: "Cate componente cuprinde arhitectura Android?",
    options: ["3", "4", "5", "6", "7"],
    correct: 2
  },
  {
    id: 133,
    question: "Care sunt limitarile dispozitivelor mobile:",
    options: [
      "Doar bateria",
      "Bateria si memoria RAM",
      "Doar memoria RAM",
      "Doar ecranul",
      "Doar procesorul"
    ],
    correct: 1
  },
  {
    id: 134,
    question: "Metoda getView() din clasa BaseAdapter returneaza:",
    options: [
      "Numarul total de elemente",
      "Elementul de pe o anumita pozitie",
      "Obiectul de tip View pentru afisare in lista",
      "ID-ul elementului",
      "Pozitia elementului"
    ],
    correct: 2
  },
  {
    id: 135,
    question: "Firebase Realtime Database:",
    options: [
      "Este o baza de date relationala",
      "Este o baza de date NoSQL",
      "Nu suporta sincronizare in timp real",
      "Necesita server propriu",
      "Nu poate fi utilizata pe Android"
    ],
    correct: 1
  }
];

export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function getGrade(score, total) {
  const percentage = (score / total) * 100;
  if (percentage >= 90) return { grade: 'A', color: '#10b981', message: 'Excelent! 🏆' };
  if (percentage >= 80) return { grade: 'B', color: '#22c55e', message: 'Foarte bine! 🌟' };
  if (percentage >= 70) return { grade: 'C', color: '#eab308', message: 'Bine! 👍' };
  if (percentage >= 60) return { grade: 'D', color: '#f97316', message: 'Acceptabil 📚' };
  return { grade: 'F', color: '#ef4444', message: 'Mai studiază! 📖' };
}
