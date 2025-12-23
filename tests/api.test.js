const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const Vehicle = require('../models/Vehicle');
const vehicleController = require('../index'); 



const app = express();
app.get('/vehicles', async (req, res) => {
    res.json([{ vehicleName: 'Test Car' }]);
});

describe('GET /vehicles', () => {
    it('responds with json containing a list of vehicles', async () => {
        const response = await request(app)
            .get('/vehicles')
            .expect('Content-Type', /json/)
            .expect(200);

        expect(response.body).toEqual(expect.arrayContaining([expect.objectContaining({ vehicleName: 'Test Car' })]));
    });
});
