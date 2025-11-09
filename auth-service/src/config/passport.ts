import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import config from './config';
import { tokenTypes } from './tokens';
import { User } from '../models';

const jwtOptions = {
  secretOrKey: config.jwt.secret,
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
};

const jwtVerify = async (payload: any, done: (error: any, user?: any) => void): Promise<void> => {
  console.log('🔍 JWT payload received:', payload);

  try {
    if (payload.type !== tokenTypes.ACCESS) {
      console.error('❌ Invalid token type:', payload.type);
      throw new Error('Invalid token type');
    }

    const user = await User.findById(payload.sub);
    if (!user) {
      console.error('❌ No user found with ID:', payload.sub);
      return done(null, undefined);
    }

    console.log('✅ Authenticated user:', user.email || user._id);
    done(null, user.toJSON());
  } catch (error) {
    // console.error('⚠️ JWT Verify Error:', error.message);
    done(error, undefined);
  }
};


const jwtStrategy = new JwtStrategy(jwtOptions, jwtVerify);

export { jwtStrategy };
