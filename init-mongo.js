db = db.getSiblingDB('university');

db.createUser({
  user: 'deanery_user',
  pwd: 'deanery_pass',
  roles: [
    { role: 'readWrite', db: 'university' },
    { role: 'dbAdmin', db: 'university' }
  ]
});

db.createUser({
  user: 'teacher_user',
  pwd: 'teacher_pass',
  roles: [
    { role: 'readWrite', db: 'university' },
    { role: 'read', db: 'university' }
  ]
});

db.createUser({
  user: 'student_user',
  pwd: 'student_pass',
  roles: [
    { role: 'read', db: 'university' }
  ]
});

const collections = [
  'academic_years',
  'faculties',
  'departments',
  'groups',
  'teachers',
  'subjects',
  'students',
  'schedules',
  'grades',
  'curriculum',
  'exams',
  'attendance'
];

collections.forEach(colName => {
  db.createCollection(colName);
});

db.academic_years.insertMany([
  {
    academic_year: "2022-2023",
    start_date: new Date("2022-09-01"),
    end_date: new Date("2023-06-30"),
    semesters: [
      {
        semester: 1,
        start_date: new Date("2022-09-01"),
        end_date: new Date("2023-01-31"),
        exam_session_start: new Date("2022-12-25"),
        exam_session_end: new Date("2023-01-31")
      },
      {
        semester: 2,
        start_date: new Date("2023-02-01"),
        end_date: new Date("2023-06-30"),
        exam_session_start: new Date("2023-05-25"),
        exam_session_end: new Date("2023-06-30")
      }
    ],
    is_current: false,
    created_at: new Date()
  },
  {
    academic_year: "2023-2024",
    start_date: new Date("2023-09-01"),
    end_date: new Date("2024-06-30"),
    semesters: [
      {
        semester: 1,
        start_date: new Date("2023-09-01"),
        end_date: new Date("2024-01-31"),
        exam_session_start: new Date("2023-12-25"),
        exam_session_end: new Date("2024-01-31")
      },
      {
        semester: 2,
        start_date: new Date("2024-02-01"),
        end_date: new Date("2024-06-30"),
        exam_session_start: new Date("2024-05-25"),
        exam_session_end: new Date("2024-06-30")
      }
    ],
    is_current: true,
    created_at: new Date()
  }
]);
print(`✓ Добавлено ${db.academic_years.countDocuments()} академических года`);

print('\n2. Добавление факультетов и кафедр...');
db.faculties.insertMany([
  {
    faculty_code: "FCS",
    name: "Факультет компьютерных наук",
    dean: "Смирнов Алексей Владимирович",
    email: "dean-cs@university.ru",
    phone: "+7 (495) 111-22-33",
    created_at: new Date()
  },
  {
    faculty_code: "FEN",
    name: "Факультет экономики и управления",
    dean: "Иванова Ольга Петровна",
    email: "dean-econ@university.ru",
    phone: "+7 (495) 111-44-55",
    created_at: new Date()
  },
  {
    faculty_code: "FL",
    name: "Филологический факультет",
    dean: "Петрова Мария Сергеевна",
    email: "dean-phil@university.ru",
    phone: "+7 (495) 111-66-77",
    created_at: new Date()
  }
]);

db.departments.insertMany([
  {
    department_code: "CS-SE",
    name: "Кафедра программной инженерии",
    faculty_code: "FCS",
    head_teacher: null, 
    email: "dept-se@university.ru",
    phone: "+7 (495) 222-11-22",
    created_at: new Date()
  },
  {
    department_code: "CS-AI",
    name: "Кафедра искусственного интеллекта",
    faculty_code: "FCS",
    head_teacher: null,
    email: "dept-ai@university.ru",
    phone: "+7 (495) 222-33-44",
    created_at: new Date()
  },
  {
    department_code: "EC-FIN",
    name: "Кафедра финансов и кредита",
    faculty_code: "FEN",
    head_teacher: null,
    email: "dept-fin@university.ru",
    phone: "+7 (495) 222-55-66",
    created_at: new Date()
  }
]);

print('\n3. Добавление учебных групп...');
const groups = db.groups.insertMany([
  {
    group_code: "CS-2023-1",
    faculty_code: "FCS",
    specialization: "Программная инженерия",
    program_code: "09.03.04",
    year: 1,
    semester: 2,
    curator_id: null,
    students_count: 25,
    created_at: new Date()
  },
  {
    group_code: "CS-2023-2",
    faculty_code: "FCS",
    specialization: "Программная инженерия",
    program_code: "09.03.04",
    year: 1,
    semester: 2,
    curator_id: null,
    students_count: 27,
    created_at: new Date()
  },
  {
    group_code: "AI-2023-1",
    faculty_code: "FCS",
    specialization: "Искусственный интеллект",
    program_code: "09.03.05",
    year: 1,
    semester: 2,
    curator_id: null,
    students_count: 22,
    created_at: new Date()
  },
  {
    group_code: "EC-2023-1",
    faculty_code: "FEN",
    specialization: "Финансы и кредит",
    program_code: "38.03.01",
    year: 1,
    semester: 2,
    curator_id: null,
    students_count: 30,
    created_at: new Date()
  },
  {
    group_code: "CS-2022-1",
    faculty_code: "FCS",
    specialization: "Программная инженерия",
    program_code: "09.03.04",
    year: 2,
    semester: 4,
    curator_id: null,
    students_count: 24,
    created_at: new Date()
  }
]);
print(`✓ Добавлено ${groups.insertedCount} учебных групп`);

print('\n4. Добавление преподавателей...');
const teachers = db.teachers.insertMany([
  {
    teacher_id: "TEA001",
    first_name: "Мария",
    last_name: "Петрова",
    patronymic: "Сергеевна",
    birth_date: new Date("1975-03-15"),
    degree: "кандидат технических наук",
    academic_title: "доцент",
    department_code: "CS-SE",
    position: "профессор",
    email: "petrova.ms@university.ru",
    phone: "+7 (999) 111-22-33",
    hire_date: new Date("2005-09-01"),
    subjects: [],
    is_active: true,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    teacher_id: "TEA002",
    first_name: "Алексей",
    last_name: "Смирнов",
    patronymic: "Владимирович",
    birth_date: new Date("1968-07-22"),
    degree: "доктор технических наук",
    academic_title: "профессор",
    department_code: "CS-SE",
    position: "заведующий кафедрой",
    email: "smirnov.av@university.ru",
    phone: "+7 (999) 222-33-44",
    hire_date: new Date("1998-09-01"),
    subjects: [],
    is_active: true,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    teacher_id: "TEA003",
    first_name: "Ольга",
    last_name: "Иванова",
    patronymic: "Петровна",
    birth_date: new Date("1980-11-05"),
    degree: "кандидат экономических наук",
    academic_title: "доцент",
    department_code: "EC-FIN",
    position: "доцент",
    email: "ivanova.op@university.ru",
    phone: "+7 (999) 333-44-55",
    hire_date: new Date("2010-09-01"),
    subjects: [],
    is_active: true,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    teacher_id: "TEA004",
    first_name: "Дмитрий",
    last_name: "Козлов",
    patronymic: "Александрович",
    birth_date: new Date("1985-12-30"),
    degree: "кандидат физико-математических наук",
    academic_title: "старший преподаватель",
    department_code: "CS-AI",
    position: "старший преподаватель",
    email: "kozlov.da@university.ru",
    phone: "+7 (999) 444-55-66",
    hire_date: new Date("2015-09-01"),
    subjects: [],
    is_active: true,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    teacher_id: "TEA005",
    first_name: "Елена",
    last_name: "Соколова",
    patronymic: "Михайловна",
    birth_date: new Date("1990-05-18"),
    degree: "магистр",
    academic_title: "преподаватель",
    department_code: "CS-SE",
    position: "ассистент",
    email: "sokolova.em@university.ru",
    phone: "+7 (999) 555-66-77",
    hire_date: new Date("2020-09-01"),
    subjects: [],
    is_active: true,
    created_at: new Date(),
    updated_at: new Date()
  }
]);
print(`✓ Добавлено ${teachers.insertedCount} преподавателей`);

print('\n5. Добавление учебных дисциплин...');
const subjects = db.subjects.insertMany([
  {
    subject_code: "CS101",
    name: "Введение в программирование",
    description: "Основы алгоритмизации и программирования на языке Python",
    credits: 4,
    hours: {
      lectures: 36,
      practice: 36,
      labs: 18,
      self_study: 72
    },
    faculty_code: "FCS",
    semester: 1,
    prerequisites: [],
    is_required: true,
    is_active: true,
    created_at: new Date()
  },
  {
    subject_code: "CS102",
    name: "Алгоритмы и структуры данных",
    description: "Изучение основных алгоритмов и структур данных",
    credits: 5,
    hours: {
      lectures: 54,
      practice: 36,
      labs: 36,
      self_study: 90
    },
    faculty_code: "FCS",
    semester: 2,
    prerequisites: ["CS101"],
    is_required: true,
    is_active: true,
    created_at: new Date()
  },
  {
    subject_code: "CS201",
    name: "Базы данных",
    description: "Проектирование и программирование баз данных",
    credits: 5,
    hours: {
      lectures: 36,
      practice: 18,
      labs: 54,
      self_study: 108
    },
    faculty_code: "FCS",
    semester: 3,
    prerequisites: ["CS102"],
    is_required: true,
    is_active: true,
    created_at: new Date()
  },
  {
    subject_code: "CS202",
    name: "Веб-технологии",
    description: "Разработка веб-приложений",
    credits: 4,
    hours: {
      lectures: 36,
      practice: 18,
      labs: 54,
      self_study: 72
    },
    faculty_code: "FCS",
    semester: 4,
    prerequisites: ["CS101", "CS201"],
    is_required: true,
    is_active: true,
    created_at: new Date()
  },
  {
    subject_code: "AI101",
    name: "Основы искусственного интеллекта",
    description: "Введение в методы искусственного интеллекта",
    credits: 4,
    hours: {
      lectures: 36,
      practice: 36,
      labs: 18,
      self_study: 72
    },
    faculty_code: "FCS",
    semester: 2,
    prerequisites: ["CS101"],
    is_required: true,
    is_active: true,
    created_at: new Date()
  },
  {
    subject_code: "MATH101",
    name: "Математический анализ",
    description: "Дифференциальное и интегральное исчисление",
    credits: 6,
    hours: {
      lectures: 72,
      practice: 72,
      labs: 0,
      self_study: 144
    },
    faculty_code: "FCS",
    semester: 1,
    prerequisites: [],
    is_required: true,
    is_active: true,
    created_at: new Date()
  },
  {
    subject_code: "ECON101",
    name: "Экономическая теория",
    description: "Основы микро- и макроэкономики",
    credits: 4,
    hours: {
      lectures: 54,
      practice: 36,
      labs: 0,
      self_study: 72
    },
    faculty_code: "FEN",
    semester: 1,
    prerequisites: [],
    is_required: true,
    is_active: true,
    created_at: new Date()
  },
  {
    subject_code: "PHIL101",
    name: "Философия",
    description: "Основы философских знаний",
    credits: 3,
    hours: {
      lectures: 36,
      practice: 18,
      labs: 0,
      self_study: 54
    },
    faculty_code: "FL",
    semester: 1,
    prerequisites: [],
    is_required: true,
    is_active: true,
    created_at: new Date()
  }
]);

const firstNames = ["Иван", "Алексей", "Дмитрий", "Андрей", "Михаил", "Сергей", "Анна", "Екатерина", "Мария", "Ольга", "Наталья", "Татьяна"];
const lastNames = ["Иванов", "Петров", "Сидоров", "Смирнов", "Кузнецов", "Попов", "Васильев", "Соколов", "Михайлов", "Новиков", "Федоров", "Морозов"];
const patronymics = ["Иванович", "Алексеевич", "Дмитриевич", "Андреевич", "Михайлович", "Сергеевич", "Ивановна", "Алексеевна", "Дмитриевна", "Андреевна", "Михайловна", "Сергеевна"];

const groupsList = db.groups.find().toArray();
const studentsData = [];

function getRandomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomBirthDate() {
  const year = 2000 + Math.floor(Math.random() * 5);
  const month = Math.floor(Math.random() * 12);
  const day = Math.floor(Math.random() * 28) + 1;
  return new Date(year, month, day);
}

for (let i = 1; i <= 30; i++) {
  const group = getRandomElement(groupsList);
  const firstName = getRandomElement(firstNames);
  const lastName = getRandomElement(lastNames);
  const patronymic = getRandomElement(patronymics);
  
  studentsData.push({
    student_id: `ST${2023000 + i}`,
    first_name: firstName,
    last_name: lastName,
    patronymic: patronymic,
    birth_date: getRandomBirthDate(),
    email: `${lastName.toLowerCase()}.${firstName[0].toLowerCase()}${i}@edu.university.ru`,
    phone: `+7 (999) ${100 + i}-${200 + i}-${300 + i}`,
    group_id: group._id,
    group_code: group.group_code,
    faculty_code: group.faculty_code,
    admission_year: 2023,
    admission_date: new Date("2023-09-01"),
    status: "активный",
    scholarship: Math.random() > 0.7,
    address: {
      city: "Москва",
      street: `ул. Студенческая, д. ${Math.floor(Math.random() * 100) + 1}`,
      apartment: Math.floor(Math.random() * 100) + 1
    },
    created_at: new Date(),
    updated_at: new Date()
  });
}

const insertedStudents = db.students.insertMany(studentsData);

const daysOfWeek = [
  { id: 1, name: "Понедельник" },
  { id: 2, name: "Вторник" },
  { id: 3, name: "Среда" },
  { id: 4, name: "Четверг" },
  { id: 5, name: "Пятница" },
  { id: 6, name: "Суббота" }
];

const timeSlots = [
  "09:00-10:30",
  "10:45-12:15",
  "13:00-14:30",
  "14:45-16:15",
  "16:30-18:00",
  "18:15-19:45"
];

const classTypes = ["лекция", "практика", "лабораторная работа"];
const classrooms = ["А-101", "А-102", "А-103", "А-201", "А-202", "А-203", "В-101", "В-102", "В-103"];

const scheduleData = [];
const subjectsList = db.subjects.find({ faculty_code: "FCS" }).toArray();
const teachersList = db.teachers.find().toArray();

groupsList.forEach(group => {
  const numClasses = 10 + Math.floor(Math.random() * 6);
  
  for (let i = 0; i < numClasses; i++) {
    const subject = getRandomElement(subjectsList);
    const teacher = getRandomElement(teachersList);
    const day = getRandomElement(daysOfWeek.filter(d => d.id <= 6));
    const timeSlot = getRandomElement(timeSlots);
    const classType = getRandomElement(classTypes);
    const classroom = getRandomElement(classrooms);
    
    scheduleData.push({
      subject_id: subject._id,
      subject_name: subject.name,
      teacher_id: teacher._id,
      teacher_name: `${teacher.last_name} ${teacher.first_name} ${teacher.patronymic}`,
      group_id: group._id,
      group_code: group.group_code,
      academic_year: "2023-2024",
      semester: group.semester,
      day_of_week: day.id,
      day_name: day.name,
      time_slot: timeSlot,
      classroom: classroom,
      class_type: classType,
      week_parity: Math.random() > 0.5 ? "четная" : "нечетная",
      start_date: new Date("2024-02-01"),
      end_date: new Date("2024-05-31"),
      is_active: true,
      created_at: new Date(),
      updated_at: new Date()
    });
  }
});

const insertedSchedules = db.schedules.insertMany(scheduleData);
print(`✓ Добавлено ${insertedSchedules.insertedCount} записей в расписании`);

print('\n8. Добавление оценок студентов...');
const studentsList = db.students.find().toArray();
const gradesData = [];

studentsList.forEach(student => {
  const numSubjects = 4 + Math.floor(Math.random() * 5);
  const studentSubjects = subjectsList.slice(0, numSubjects);
  
  studentSubjects.forEach(subject => {
    const teacher = getRandomElement(teachersList);
    const gradeTypes = ["экзамен", "зачет", "курсовая работа", "проект"];
    const gradeType = getRandomElement(gradeTypes);
    
    let grade, gradePoints;
    if (Math.random() > 0.9) {
      grade = 2;
      gradePoints = 45 + Math.floor(Math.random() * 15);
    } else if (Math.random() > 0.7) {
      grade = 3;
      gradePoints = 60 + Math.floor(Math.random() * 15);
    } else if (Math.random() > 0.4) {
      grade = 4;
      gradePoints = 75 + Math.floor(Math.random() * 10);
    } else { 
      grade = 5;
      gradePoints = 85 + Math.floor(Math.random() * 16);
    }
    
    const startDate = new Date("2023-09-01");
    const endDate = new Date("2024-01-31");
    const gradeDate = new Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()));
    
    gradesData.push({
      student_id: student._id,
      student_name: `${student.last_name} ${student.first_name} ${student.patronymic}`,
      subject_id: subject._id,
      subject_name: subject.name,
      teacher_id: teacher._id,
      teacher_name: `${teacher.last_name} ${teacher.first_name} ${teacher.patronymic}`,
      academic_year: "2023-2024",
      semester: student.group_id === groupsList[4]._id ? 3 : 1, 
      grade_type: gradeType,
      grade: grade,
      grade_points: gradePoints,
      grade_date: gradeDate,
      attempt: 1,
      retake_count: grade === 2 ? 1 : 0,
      comments: grade === 5 ? "Отличные знания" : 
                grade === 4 ? "Хорошие знания" : 
                grade === 3 ? "Удовлетворительные знания" : "Требуется дополнительная подготовка",
      group_code: student.group_code,
      created_at: gradeDate,
      updated_at: gradeDate
    });
  });
});

studentsList.slice(0, 15).forEach(student => {
  const subject = getRandomElement(subjectsList);
  const teacher = getRandomElement(teachersList);
  const grade = 3 + Math.floor(Math.random() * 3); // 3-5
  const gradePoints = grade === 3 ? 65 + Math.floor(Math.random() * 10) :
                     grade === 4 ? 75 + Math.floor(Math.random() * 10) :
                     85 + Math.floor(Math.random() * 15);
  
  const gradeDate = new Date("2024-02-15");
  gradeDate.setDate(gradeDate.getDate() + Math.floor(Math.random() * 30));
  
  gradesData.push({
    student_id: student._id,
    student_name: `${student.last_name} ${student.first_name} ${student.patronymic}`,
    subject_id: subject._id,
    subject_name: subject.name,
    teacher_id: teacher._id,
    teacher_name: `${teacher.last_name} ${teacher.first_name} ${teacher.patronymic}`,
    academic_year: "2023-2024",
    semester: 2,
    grade_type: "экзамен",
    grade: grade,
    grade_points: gradePoints,
    grade_date: gradeDate,
    attempt: 1,
    retake_count: 0,
    comments: grade === 5 ? "Отличная работа" : "Хорошие результаты",
    group_code: student.group_code,
    created_at: gradeDate,
    updated_at: gradeDate
  });
});

const insertedGrades = db.grades.insertMany(gradesData);
print(`✓ Добавлено ${insertedGrades.insertedCount} оценок`);

print('\n9. Добавление записей о посещаемости...');
const attendanceData = [];

scheduleData.forEach(schedule => {
  const groupStudents = studentsList.filter(s => s.group_code === schedule.group_code);
  const numStudentsToAdd = Math.min(5, groupStudents.length);
  const selectedStudents = groupStudents.sort(() => 0.5 - Math.random()).slice(0, numStudentsToAdd);
  
  const startDate = new Date(schedule.start_date);
  const endDate = new Date(schedule.end_date);
  
  const numClasses = 2 + Math.floor(Math.random() * 3);
  
  for (let i = 0; i < numClasses; i++) {
    const classDate = new Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()));
    
    selectedStudents.forEach(student => {
      const isPresent = Math.random() > 0.2;
      
      attendanceData.push({
        student_id: student._id,
        student_name: `${student.last_name} ${student.first_name}`,
        schedule_id: schedule._id,
        subject_name: schedule.subject_name,
        class_date: classDate,
        day_of_week: schedule.day_of_week,
        time_slot: schedule.time_slot,
        classroom: schedule.classroom,
        teacher_name: schedule.teacher_name,
        is_present: isPresent,
        reason: isPresent ? null : (Math.random() > 0.5 ? "Болезнь" : "По семейным обстоятельствам"),
        group_code: schedule.group_code,
        created_at: new Date(),
        updated_at: new Date()
      });
    });
  }
});

const insertedAttendance = db.attendance.insertMany(attendanceData);
db.curriculum.insertMany([
  {
    program_code: "09.03.04",
    program_name: "Программная инженерия",
    faculty_code: "FCS",
    duration_years: 4,
    total_credits: 240,
    subjects: subjectsList.filter(s => s.faculty_code === "FCS").map(s => ({
      subject_id: s._id,
      subject_code: s.subject_code,
      semester: s.semester,
      credits: s.credits,
      is_required: s.is_required
    })),
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    program_code: "38.03.01",
    program_name: "Экономика",
    faculty_code: "FEN",
    duration_years: 4,
    total_credits: 240,
    subjects: subjectsList.filter(s => s.faculty_code === "FEN").map(s => ({
      subject_id: s._id,
      subject_code: s.subject_code,
      semester: s.semester,
      credits: s.credits,
      is_required: s.is_required
    })),
    created_at: new Date(),
    updated_at: new Date()
  }
]);
const examsData = [];

subjectsList.forEach(subject => {
  const examDate = new Date("2024-01-15");
  examDate.setDate(examDate.getDate() + Math.floor(Math.random() * 14));
  
  examsData.push({
    subject_id: subject._id,
    subject_name: subject.name,
    exam_type: subject.credits > 3 ? "экзамен" : "зачет",
    exam_date: examDate,
    start_time: "10:00",
    classroom: getRandomElement(classrooms),
    teacher_id: getRandomElement(teachersList)._id,
    academic_year: "2023-2024",
    semester: 1,
    groups: groupsList.filter(g => g.faculty_code === "FCS").map(g => g.group_code),
    max_students: 30,
    created_at: new Date(),
    updated_at: new Date()
  });
});

db.exams.insertMany(examsData);
db.departments.updateOne(
  { department_code: "CS-SE" },
  { $set: { head_teacher: db.teachers.findOne({ teacher_id: "TEA002" })._id } }
);

db.departments.updateOne(
  { department_code: "CS-AI" },
  { $set: { head_teacher: db.teachers.findOne({ teacher_id: "TEA004" })._id } }
);

db.departments.updateOne(
  { department_code: "EC-FIN" },
  { $set: { head_teacher: db.teachers.findOne({ teacher_id: "TEA003" })._id } }
);

groupsList.forEach((group, index) => {
  const teacherIndex = index % teachersList.length;
  db.groups.updateOne(
    { _id: group._id },
    { $set: { curator_id: teachersList[teacherIndex]._id } }
  );
});

teachersList.forEach(teacher => {
  const teacherSubjects = subjectsList
    .slice(0, 2 + Math.floor(Math.random() * 3))
    .map(s => s._id);
  
  db.teachers.updateOne(
    { _id: teacher._id },
    { $set: { subjects: teacherSubjects } }
  );
});

groupsList.forEach(group => {
  const studentCount = db.students.countDocuments({ group_id: group._id });
  db.groups.updateOne(
    { _id: group._id },
    { $set: { students_count: studentCount } }
  );
});

db.students.createIndex({ "student_id": 1 }, { unique: true, name: "student_id_unique" });
db.students.createIndex({ "email": 1 }, { unique: true, name: "student_email_unique" });
db.students.createIndex({ "group_id": 1 }, { name: "student_group_idx" });
db.students.createIndex({ "faculty_code": 1 }, { name: "student_faculty_idx" });
db.students.createIndex(
  { "last_name": 1, "first_name": 1, "patronymic": 1 },
  { name: "student_name_idx" }
);

db.teachers.createIndex({ "teacher_id": 1 }, { unique: true, name: "teacher_id_unique" });
db.teachers.createIndex({ "email": 1 }, { unique: true, name: "teacher_email_unique" });
db.teachers.createIndex({ "department_code": 1 }, { name: "teacher_department_idx" });
db.teachers.createIndex(
  { "last_name": 1, "first_name": 1, "patronymic": 1 },
  { name: "teacher_name_idx" }
);

db.groups.createIndex({ "group_code": 1 }, { unique: true, name: "group_code_unique" });
db.groups.createIndex({ "faculty_code": 1 }, { name: "group_faculty_idx" });
db.groups.createIndex({ "specialization": 1 }, { name: "group_specialization_idx" });

db.subjects.createIndex({ "subject_code": 1 }, { unique: true, name: "subject_code_unique" });
db.subjects.createIndex({ "faculty_code": 1, "semester": 1 }, { name: "subject_faculty_semester_idx" });
db.subjects.createIndex({ "name": "text" }, { name: "subject_text_search" });

db.grades.createIndex(
  { "student_id": 1, "academic_year": 1, "semester": 1 },
  { name: "grades_student_academic_idx" }
);
db.grades.createIndex(
  { "group_code": 1, "subject_id": 1, "academic_year": 1 },
  { name: "grades_group_subject_idx" }
);
db.grades.createIndex(
  { "teacher_id": 1, "grade_date": -1 },
  { name: "grades_teacher_date_idx" }
);
db.grades.createIndex(
  { "subject_id": 1, "grade": 1 },
  { name: "grades_subject_grade_idx" }
);
db.grades.createIndex(
  { "grade_date": -1 },
  { name: "grades_date_idx" }
);

db.schedules.createIndex(
  { "group_code": 1, "day_of_week": 1, "time_slot": 1 },
  { name: "schedule_group_time_idx" }
);
db.schedules.createIndex(
  { "teacher_id": 1, "day_of_week": 1 },
  { name: "schedule_teacher_day_idx" }
);
db.schedules.createIndex(
  { "academic_year": 1, "semester": 1, "is_active": 1 },
  { name: "schedule_academic_active_idx" }
);

db.attendance.createIndex(
  { "student_id": 1, "class_date": -1 },
  { name: "attendance_student_date_idx" }
);
db.attendance.createIndex(
  { "group_code": 1, "class_date": 1 },
  { name: "attendance_group_date_idx" }
);

db.exams.createIndex(
  { "subject_id": 1, "exam_date": 1 },
  { name: "exams_subject_date_idx" }
);

db.academic_years.createIndex(
  { "academic_year": 1 },
  { unique: true, name: "academic_year_unique" }
);