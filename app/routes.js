//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/create-routes/
//

const govukPrototypeKit = require('govuk-prototype-kit');
const router = govukPrototypeKit.requests.setupRouter();

router.post('/find-your-application', function (req, res) {
  const data = req.session.data;
  const errors = {};
  const errorList = [];
  const dobFields = {};

  // Reference number
  const reference = (data['reference'] || '').replace(/\s/g, '');

  if (!reference) {
    errors.reference = 'Enter your application reference number';
  } else if (!/^[A-Za-z]{2}\d{6}$/.test(reference)) {
    errors.reference =
      'Enter your reference number in the correct format, like PA123456';
  }

  if (errors.reference) {
    errorList.push({ text: errors.reference, href: '#reference' });
  }

  // Date of birth
  const day = (data['dob-day'] || '').trim();
  const month = (data['dob-month'] || '').trim();
  const year = (data['dob-year'] || '').trim();

  const missing = [];
  if (!day) missing.push('day');
  if (!month) missing.push('month');
  if (!year) missing.push('year');

  if (missing.length === 3) {
    errors.dob = 'Enter your date of birth';
    dobFields.day = dobFields.month = dobFields.year = true;
  } else if (missing.length > 0) {
    errors.dob = 'Date of birth must include a ' + missing.join(' and ');
    missing.forEach(function (part) {
      dobFields[part] = true;
    });
  } else {
    const d = parseInt(day, 10);
    const m = parseInt(month, 10);
    const y = parseInt(year, 10);
    const date = new Date(y, m - 1, d);
    const isRealDate =
      year.length === 4 &&
      date.getFullYear() === y &&
      date.getMonth() === m - 1 &&
      date.getDate() === d;

    if (!isRealDate) {
      errors.dob = 'Date of birth must be a real date';
      dobFields.day = dobFields.month = dobFields.year = true;
    } else if (date > new Date()) {
      errors.dob = 'Date of birth must be in the past';
      dobFields.day = dobFields.month = dobFields.year = true;
    }
  }

  if (errors.dob) {
    const first = dobFields.day ? 'day' : dobFields.month ? 'month' : 'year';
    errorList.push({ text: errors.dob, href: '#dob-' + first });
  }

  // Show errors, or move on
  if (errorList.length > 0) {
    return res.render('find-your-application', {
      errors,
      errorList,
      dobFields,
    });
  }

  res.redirect('/your-applications');
});

router.get('/application/:id', function (req, res) {
  const applications = req.session.data['applications'] || [];
  const application = applications.find(function (a) {
    return a.id === req.params.id;
  });

  if (!application) {
    return res.redirect('/your-applications');
  }

  res.render('application-detail', { application });
});
