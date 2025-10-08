<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest


## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Deployment

`//localhost:3000/transaction/run` совершает транзакцию, отправляется с телом запроса следующего вида:
```json
{ 
    "action": 0, // 0 - пополнение, 1 - списание, 2 - сброс
    "amount": 60.5,
    "user_id": 1
}
```
`//localhost:3000/user/1` выводит информацию о пользователе


## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
