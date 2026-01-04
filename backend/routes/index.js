var express = require('express');
var router = express.Router();

/* GET home/landing page. */
router.get('/', function (req, res, next) {
  res.json({
    message: 'Welcome to UnivSync API',
    version: '1.0.0',
    endpoints: {
      landing: '/',
      dashboard: '/dashboard',
      auth: '/auth/*',
      users: '/users'
    }
  });
});

/* GET dashboard data */
router.get('/dashboard', function (req, res, next) {
  res.json({
    success: true,
    data: {
      stats: {
        totalUsers: 150,
        activeProjects: 23,
        completedTasks: 456
      },
      recentActivity: [
        { id: 1, action: 'New user registered', timestamp: new Date() },
        { id: 2, action: 'Project created', timestamp: new Date() }
      ]
    }
  });
});

module.exports = router;
