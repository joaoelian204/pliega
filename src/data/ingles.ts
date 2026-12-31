/** Las figuras en inglés: nombre, nota y [título, ayuda] de cada paso, en el mismo orden que en `figuras/`. */
type Texto = [titulo: string, ayuda: string];
export interface Traduccion { nombre: string; nota: string; pasos: Texto[] }

// Pasos que comparten varias figuras
const mitad: Texto = ['Fold the top corner down to the bottom one.', 'Line up the two corners before you crease. Everything else depends on this triangle.'];
const mitadArriba: Texto = ['Fold the bottom corner up to the top one.', 'Line up the two corners, then crease from the center outward.'];
const mitadHoja: Texto = ['Fold the sheet in half.', 'The top edge comes down to meet the bottom edge.'];
const espejo = 'Mirror the previous step.';
const triangulo: Texto = ['Push in both corners.', 'Tuck each corner inside, between the layers. You get a triangle with four flaps.'];
const baseCuadrada: Texto = ['Push in both corners.', 'Tuck each corner inside, between the layers, down to the bottom point. This is the square base.'];
const petalo: Texto = ['Lift the first petal.', 'Bring the front edges to the center and raise the point of the first layer.'];
const aplasta: Texto = ['Squash the four flaps.', 'Open each one with your finger and flatten it over its center, like a kite.'];
const petalos: Texto = ['Lift the four petals.', 'On each side, bring the lower edges to the center and raise the loose edge. This is the frog base.'];
const afina: Texto = ['Narrow the four legs.', 'Bring the edges of each flap to the center.'];
const cabeza: Texto = ['Fold the head.', 'A short inside fold at the tip of the neck.'];
const cuartos: Texto = ['Push in all four corners.', 'Tuck each one inside, between the layers. A point appears on each side.'];

export const ingles: Record<string, Traduccion> = {
  fuji: { nombre: 'Mount Fuji', nota: 'The snow on the summit is the white back of the paper.', pasos: [
    ['Bring down the summit.', 'Fold the top corner toward you. White shows up: it has snowed.'],
    ['Break the snow line.', 'Fold up just the little white tip so the snow doesn’t end in a point.'],
    ['Fold the bottom half behind.', 'This is a mountain fold: the point goes behind and peeks out at the top.'],
    ['Hide what sticks out.', 'Fold that point behind, level with the summit.'],
  ] },
  zorro: { nombre: 'Fox', nota: 'At Inari shrines, foxes are messengers.', pasos: [
    mitad,
    ['Lift the left corner.', 'The fold starts at the bottom point. This will be the first ear.'],
    ['Lift the right corner.', 'Try to get both ears to the same height.'],
    ['Bring out the snout.', 'Fold up only the first layer of the point so the white shows.'],
  ] },
  casa: { nombre: 'House', nota: 'Three folds and a pencil.', pasos: [
    ['Bring the left corner to the center.', 'The top edge should sit right on the middle line.'],
    ['Bring the right corner to the center.', 'The two edges meet without overlapping. That’s the roof.'],
    ['Hide the bottom edge.', 'Fold a strip behind so the house can stand.'],
  ] },
  gato: { nombre: 'Cat', nota: 'You draw the face at the end. No two cats turn out alike.', pasos: [
    mitad,
    ['Lift the left corner.', 'Fold it diagonally, a little wider than the fox’s ear.'],
    ['Lift the right corner.', espejo],
    ['Hide the chin.', 'Fold the bottom point behind to round the face.'],
  ] },
  barco: { nombre: 'Boat', nota: 'Colored sail, white hull: two sides of the same sheet.', pasos: [
    ['Fold up the bottom edge.', 'Make it a wide strip. This will be the hull.'],
    ['Fold the left corner behind.', 'The fold runs from the middle of the top to the edge of the hull.'],
    ['Fold the right corner behind.', 'The sail now comes to a point.'],
    ['Shape the hull.', 'Fold the two bottom corners behind.'],
  ] },
  perro: { nombre: 'Dog', nota: 'Move the ears and you get a different breed.', pasos: [
    mitad,
    ['Fold down the left ear.', 'Fold the corner down, tilted slightly outward.'],
    ['Fold down the right ear.', espejo],
    ['Fold up the snout.', 'Fold only the first layer of the point upward.'],
    ['Hide the chin.', 'Fold the back layer behind.'],
  ] },
  onigiri: { nombre: 'Onigiri', nota: 'White side for the rice, colored side for the seaweed.', pasos: [
    ['Fold up the bottom corner.', 'The colored triangle is the nori seaweed.'],
    ['Trim the seaweed with a fold.', 'Tuck the tip of the triangle under itself.'],
    ['Round the sides.', 'Fold both corners behind.'],
    ['Round the top.', 'A small fold to the back.'],
  ] },
  ballena: { nombre: 'Whale', nota: 'It starts from the kite base, just like the swan.', pasos: [
    ['Bring the top edge to the center.', 'The fold starts at the right corner.'],
    ['Bring the bottom edge to the center.', 'The two edges meet: this is the kite base.'],
    ['Fold in the left corner.', 'Fold it until it touches the edges. This will be the forehead.'],
    ['Fold in half, to the back.', 'The lower part goes behind the upper part.'],
    ['Raise the tail.', 'Fold the right point upward.'],
  ] },
  tulipan: { nombre: 'Tulip', nota: 'Add a green strip behind it and you have a stem.', pasos: [
    mitadArriba,
    ['Fold up the left petal.', 'The corner points up and slightly outward.'],
    ['Fold up the right petal.', 'Mirror the previous step. The center point shows between the two.'],
    ['Round the base.', 'Fold the bottom point and the sides behind.'],
  ] },
  pez: { nombre: 'Fish', nota: 'The tail is made of the two front flaps, crossed.', pasos: [
    mitadHoja,
    triangulo,
    ['Lay it on its side.', 'The closed point faces left: that’s the mouth.'],
    ['Cross the top flap.', 'Fold down the first layer until its point sticks out past the back.'],
    ['Cross the bottom flap.', 'Mirror the previous step. The two points form the tail.'],
  ] },
  vaso: { nombre: 'Cup', nota: 'Use clean paper and you can really drink from it.', pasos: [
    mitadArriba,
    ['Fold the left corner across.', 'Bring it to the opposite edge. Its top side ends up level.'],
    ['Fold the right corner across.', 'Do the same the other way, on top.'],
    ['Fold down the first flap.', 'Fold only the front layer of the point toward you.'],
    ['Fold the other one behind.', 'The second layer goes to the back. Open it up and it’s ready.'],
  ] },
  panda: { nombre: 'Panda', nota: 'Paper that is black on one side and white on the other: that’s all it takes.', pasos: [
    ['Fold down the two top corners.', 'The dark triangles are the ears.'],
    ['Round the chin.', 'Fold the two bottom corners behind.'],
    ['Narrow the face.', 'A thin fold to the back on each side.'],
  ] },
  cometa: { nombre: 'Kite', nota: 'At New Year, kites are flown to carry wishes up to the sky.', pasos: [
    ['Bring the left edge to the center.', 'The fold starts at the bottom point.'],
    ['Bring the right edge to the center.', 'The two edges meet. This is the kite base, the start of many models.'],
  ] },
  buho: { nombre: 'Owl', nota: 'Fukurō sounds like “no hardship”, so owls are given for good luck.', pasos: [
    ['Bring two edges to the center.', 'The folds start at the bottom point.'],
    ['Turn it over.', 'The smooth side is now in front.'],
    ['Fold down the top point.', 'The white triangle is the face, and its tip is the beak.'],
    ['Hide the bottom point.', 'Fold it behind so the owl can perch.'],
  ] },
  helado: { nombre: 'Ice Cream', nota: 'The white back of the paper is the vanilla.', pasos: [
    ['Shape the cone.', 'Bring the two lower edges to the center.'],
    ['Fold down the top point.', 'Fold it to the back.'],
    ['Round the scoop.', 'Fold the two corners slightly behind.'],
  ] },
  fantasma: { nombre: 'Ghost', nota: 'Japanese ghosts have no feet.', pasos: [
    ['Bring two edges to the center.', 'The folds start at the bottom point.'],
    ['Turn it over.', 'The clean side is now in front.'],
    ['Round the head.', 'Fold the top point and the corners behind.'],
    ['Twist the tail.', 'Fold the bottom point to one side.'],
  ] },
  pino: { nombre: 'Potted Pine', nota: 'Pines never lose their needles, which is why they bring good luck.', pasos: [
    ['Bring two edges to the center.', 'The folds start at the top point.'],
    ['Fold the white point behind.', 'Fold it level with the green.'],
    ['Bring it back down.', 'Fold the same point down so it peeks out. This will be the pot.'],
    ['Blunt the tip with a fold.', 'Hide it behind so the pot can stand.'],
  ] },
  ranita: { nombre: 'Frog Face', nota: 'Kaeru means both “frog” and “to return”: keep one in your wallet to call your money back.', pasos: [
    mitad,
    ['Lift both corners.', 'They stick out at the top: these will be the eyes.'],
    ['Round the eyes.', 'Fold each little tip behind.'],
    ['Hide the chin.', 'Fold the bottom point behind.'],
  ] },
  sobre: { nombre: 'Envelope', nota: 'Write your letter inside, on the white side.', pasos: [
    ['Bring both sides to the center.', 'The points meet without overlapping.'],
    ['Fold up the bottom point.', 'Take it just past the center to hold the sides.'],
    ['Close the flap.', 'The top point seals the envelope.'],
  ] },
  murcielago: { nombre: 'Bat', nota: 'Its old name contains the character for good fortune.', pasos: [
    mitad,
    ['Fold up the bottom point.', 'Take both layers together until they stick out at the top: that’s the head.'],
    ['Fold down the left wing.', 'Fold the point downward.'],
    ['Fold down the right wing.', espejo],
  ] },
  'gorro-papel': { nombre: 'Paper Hat', nota: 'Use a sheet of newspaper and it will fit you.', pasos: [
    ['Narrow the sheet.', 'Fold a strip inward on each side.'],
    ['Fold in half.', 'The top edge comes down to meet the bottom edge.'],
    ['Fold down both corners.', 'They meet in the center. A strip is left over at the bottom.'],
    ['Fold up the front brim.', 'Only the first layer.'],
    ['Fold up the back brim.', 'Do the same on the other side. Open it and put it on.'],
  ] },
  mariquita: { nombre: 'Ladybug', nota: 'In Japanese it is the “sun insect”, because it always climbs toward the light.', pasos: [
    mitad,
    ['Fold down both wings.', 'Bring the corners toward the bottom point, slightly apart.'],
    ['Shape the head.', 'Fold the top point behind.'],
    ['Round the sides.', 'Fold the side corners slightly behind.'],
  ] },
  joya: { nombre: 'Gem', nota: 'Draw the facets with a pencil and ruler.', pasos: [
    mitad,
    ['Fold the left corner.', 'Take it behind, with a slanted fold.'],
    ['Fold the right corner.', espejo],
  ] },
  sandia: { nombre: 'Watermelon', nota: 'The rind is the white back of the paper.', pasos: [
    ['Fold down a strip at the top.', 'Keep it thin and even: this is the rind.'],
    ['Fold up the bottom corners.', 'Just a little, to the back, starting from the center.'],
    ['Trim the left side with a fold.', 'Fold it behind, from the corner to the bottom center.'],
    ['Repeat on the right.', 'You get a pointed slice.'],
  ] },
  lapiz: { nombre: 'Pencil', nota: 'It works as a bookmark.', pasos: [
    ['Bring the top corners to the center.', 'The white will be the wood.'],
    ['Fold up the bottom edge.', 'A thin strip: the eraser.'],
    ['Fold both sides behind.', 'Fold a little, then again, until it is two fingers wide.'],
  ] },
  comecocos: { nombre: 'Fortune Teller', nota: 'Slip your fingers in, ask for a number and read the fortune under the flap.', pasos: [
    ['Bring all four corners to the center.', 'The points meet without overlapping.'],
    ['Turn it over.', 'The side without openings is now in front.'],
    ['Bring the four points to the center again.', 'You get eight triangles. Write a number on each one.'],
  ] },
  marcapaginas: { nombre: 'Corner Bookmark', nota: 'It slips over the corner of the page.', pasos: [
    mitadArriba,
    ['Fold down the first layer.', 'The front point touches the bottom edge: this is the pocket.'],
    ['Tuck in both corners.', 'Bring them to the top point, passing inside the pocket.'],
    ['Hide the points.', 'Fold whatever is left over down into the pocket too.'],
  ] },
  pinguino: { nombre: 'Penguin', nota: 'The white back of the paper becomes the belly.', pasos: [
    ['Fold both sides in.', 'The folds start at the top point. Leave a white strip in the center.'],
    ['Narrow the body.', 'Fold the sides behind, again starting from the point.'],
    ['Fold down the head.', 'Fold the top point toward you: the beak faces down.'],
    ['Shorten the beak.', 'Tuck the tip underneath.'],
    ['Shape the feet.', 'Fold the bottom point behind.'],
  ] },
  corazon: { nombre: 'Heart', nota: 'Kokoro means heart, mind and spirit all at once.', pasos: [
    ['Bring the top corner to the center.', 'Crease the horizontal edge well.'],
    ['Bring the bottom corner to the top edge.', 'The point just touches the previous fold.'],
    ['Fold up the left half.', 'The bottom edge ends up vertical, right along the center.'],
    ['Fold up the right half.', 'Mirror the previous step until both sides meet.'],
    ['Hide the two points.', 'Fold the top peaks behind.'],
    ['Round the sides.', 'Fold each corner slightly behind.'],
  ] },
  conejo: { nombre: 'Rabbit', nota: 'In Japan, the full moon hides a rabbit pounding mochi.', pasos: [
    mitadArriba,
    ['Fold a strip at the bottom.', 'Fold up the long edge by about a finger’s width.'],
    ['Fold down the top point.', 'Fold it toward you: this will be the forehead.'],
    ['Fold up the left ear.', 'Fold from the center. The strip ends up almost vertical.'],
    ['Fold up the right ear.', espejo],
    ['Turn it over.', 'The clean face is on the other side.'],
    ['Hide the chin.', 'Fold the bottom point behind.'],
  ] },
  carro: { nombre: 'Car', nota: 'The cabin is the white back of the paper.', pasos: [
    ['Fold up the bottom edge.', 'Leave a strip free at the top: this will be the cabin.'],
    ['Slant the windshield.', 'Fold the left corner behind, only the white layer.'],
    ['Slant the rear.', 'Fold the right corner behind.'],
    ['Lower the roof.', 'Fold a thin strip behind.'],
    ['Round the bumpers.', 'Fold the bottom corners slightly.'],
  ] },
  cerdito: { nombre: 'Piglet', nota: 'The snout comes from folding the same point twice.', pasos: [
    ['Fold the sheet into a triangle.', 'The top corner comes down to the bottom one.'],
    ['Fold down the ears.', 'Fold both corners down and inward.'],
    ['Fold up the bottom point.', 'Take both layers together to the middle of the face.'],
    ['Fold down the tip.', 'Fold it once more: that’s the snout.'],
  ] },
  gorro: { nombre: 'Santa Hat', nota: 'The trim is the white back of the paper. You draw the pom-pom.', pasos: [
    ['Fold up the bottom edge.', 'A white strip, two fingers wide.'],
    ['Fold the left side behind.', 'From the middle of the top to the bottom corner.'],
    ['Fold the right side behind.', 'Mirror the previous step: you get a cone.'],
    ['Let the tip flop over.', 'Fold the point to one side.'],
  ] },
  mariposa: { nombre: 'Butterfly', nota: 'A pair of paper butterflies decorates the sake at weddings.', pasos: [
    mitadHoja,
    ['Push in both corners.', 'Tuck each corner inside, between the layers. You get a triangle.'],
    ['Rotate the triangle.', 'The long side goes on top.'],
    ['Hide the bottom point.', 'Fold all the layers behind.'],
    ['Fold down the front wings.', 'Fold the two flaps of the first layer, starting from the top center.'],
  ] },
  cohete: { nombre: 'Rocket', nota: 'It starts just like a paper plane.', pasos: [
    ['Bring the top corners to the center.', 'The two edges meet on the middle line.'],
    ['Fold the left side to the center.', 'The edge ends up vertical, in the middle.'],
    ['Fold the right side to the center.', 'The body is now narrow.'],
    ['Open the fins.', 'Fold the bottom corners outward.'],
  ] },
  pato: { nombre: 'Duck', nota: 'The swan’s simpler cousin.', pasos: [
    ['Bring two edges to the center.', 'The folds start at the left point.'],
    ['Turn it over.', 'Keep the long point on the left.'],
    ['Fold in half.', 'The upper part goes behind.'],
    ['Raise the neck.', 'Push the point between the two layers and lift it.'],
    ['Fold the beak.', 'Another inside fold, near the tip.'],
  ] },
  avion: { nombre: 'Paper Plane', nota: 'Crease the folds firmly: it flies straighter.', pasos: [
    ['Bring the top corners to the center.', 'The edges meet without overlapping.'],
    ['Sharpen the nose.', 'Bring both slanted edges to the center again.'],
    ['Fold in half.', 'One side goes behind the other.'],
    ['Lay it on its side.', 'The nose points right and the fold is at the bottom.'],
    ['Fold down both wings.', 'One toward you and one to the back, almost parallel to the belly.'],
  ] },
  raton: { nombre: 'Mouse', nota: 'The first animal of the zodiac: it reached the finish line riding on the ox.', pasos: [
    ['Bring two edges to the center.', 'The folds start at the left point: the snout.'],
    ['Hide the white point.', 'Fold it behind, level with the color.'],
    ['Fold in half.', 'The lower part goes behind.'],
    ['Raise the ears.', 'Fold up the loose flap on each side.'],
  ] },
  daruma: { nombre: 'Daruma', nota: 'You paint one eye when you make a wish and the other when it comes true.', pasos: [
    ['Fold down the top edge.', 'A wide strip: the forehead.'],
    ['Fold up the bottom edge.', 'A little wider: the belly.'],
    ['Fold in both sides.', 'The white window that remains is the face.'],
    ['Round the corners.', 'Fold all four behind.'],
  ] },
  cangrejo: { nombre: 'Crab', nota: 'It walks sideways, of course.', pasos: [
    mitadHoja,
    triangulo,
    ['Flatten the shell.', 'Fold the top point behind.'],
    ['Fold up both claws.', 'Fold the front flaps upward, starting from the bottom center.'],
  ] },
  corbata: { nombre: 'Necktie', nota: 'The classic paper gift for Father’s Day.', pasos: [
    ['Bring two edges to the center.', 'The folds start at the top point.'],
    ['Turn it over.', 'The smooth side is now in front.'],
    ['Fold down the point.', 'Fold it toward you.'],
    ['Fold it back up.', 'A little below the first fold: that’s the knot.'],
    ['Narrow the tie.', 'Fold the sides behind, starting from the knot.'],
  ] },
  serpiente: { nombre: 'Snake', nota: 'A shed snakeskin in your wallet is said to attract money.', pasos: [
    ['Bring two points to the center.', 'The top one and the bottom one.'],
    ['Repeat with the edges.', 'To the center again.'],
    ['And once more.', 'You get a long strip with two points.'],
    ['Raise the left half.', 'Fold it diagonally, upward.'],
    ['Turn the head.', 'Another diagonal: the point faces left.'],
    ['Fold down the right half.', 'The same diagonal, but behind.'],
    ['Curl the tail.', 'One last fold the other way.'],
  ] },
  camisa: { nombre: 'Shirt', nota: 'You can also fold it from a banknote, as a gift.', pasos: [
    ['Bring the sides to the center.', 'Like a pair of doors.'],
    ['Open the sleeves.', 'Fold the two bottom corners outward.'],
    ['Fold a strip at the top.', 'Thin, and to the back. This will be the collar.'],
    ['Shape the collar.', 'Bring the two top corners to the center.'],
    ['Fold the bottom part up behind.', 'The sleeves stick out at the sides, below the collar.'],
  ] },
  tortuga: { nombre: 'Turtle', nota: 'The crane lives a thousand years, the saying goes; the turtle, ten thousand.', pasos: [
    ['Bring the sides to the center.', 'Like a pair of doors.'],
    ['Bring the top and bottom to the center.', 'You get a small square.'],
    ['Push in all four corners.', 'Tuck each one inside, between the layers.'],
    ['Fold up the front legs.', 'Bring the two upper flaps to the top point.'],
    ['Open them outward.', 'Fold each leg back on itself.'],
    ['Repeat with the back legs.', 'Down and then outward, a little wider.'],
    ['Narrow the belly.', 'Fold the side points behind.'],
  ] },
  planeador: { nombre: 'Glider', nota: 'Its weight is up front: it flies slow and far.', pasos: [
    ['Fold down the top edge.', 'A wide strip: it adds weight to the nose.'],
    ['Bring the corners to the center.', 'The edges meet on the middle line.'],
    ['Blunt the nose.', 'Fold the point behind.'],
    ['Fold in half.', 'One side goes behind the other.'],
    ['Lay it on its side.', 'The nose points right.'],
    ['Fold down both wings.', 'One toward you and one to the back.'],
  ] },
  molinillo: { nombre: 'Pinwheel', nota: 'Pin it through the center to a stick and it spins in the wind.', pasos: [
    ['Bring two edges to the center.', 'The top and bottom edges meet on the middle line, like a pair of doors.'],
    cuartos,
    ['Gather the sides.', 'Slide the back layer under the doors. Four loose points remain: this is the windmill base.'],
    ['Fold up one blade.', 'Fold the upper left point upward.'],
    ['Fold down the opposite one.', 'The lower right point goes down. All four turn the same way.'],
  ] },
  girasol: { nombre: 'Sunflower', nota: 'The base is called zabuton, like the floor cushion.', pasos: [
    ['Bring two points to the center.', 'The top one and the bottom one.'],
    ['Bring in the other two.', 'All four points meet: this is the zabuton base.'],
    ['Open the top and bottom petals.', 'Fold each point back out, past the edge.'],
    ['Open the side petals.', 'The same size as the other two.'],
  ] },
  cigarra: { nombre: 'Cicada', nota: 'Its song announces the Japanese summer.', pasos: [
    mitadArriba,
    ['Bring both corners up to the point.', 'You get a square standing on one corner.'],
    ['Fold down the wings.', 'Fold each point down and outward.'],
    ['Fold down the first layer.', 'Fold only the front sheet.'],
    ['Fold down the second layer.', 'A little higher up, so both can be seen.'],
    ['Narrow the body.', 'Fold the sides behind.'],
  ] },
  cisne: { nombre: 'Swan', nota: 'The neck folds inside, between the two layers.', pasos: [
    ['Bring two edges to the center.', 'The folds start at the left point. This is the kite base.'],
    ['Turn it over.', 'Keep the long point on the left again.'],
    ['Sharpen the kite.', 'Bring the two long edges to the center once more.'],
    ['Fold in half.', 'The upper part goes behind.'],
    ['Raise the neck.', 'Fold the long point up, pushing it between the layers.'],
    ['Fold the head.', 'Another short inside fold, near the tip.'],
  ] },
  kabuto: { nombre: 'Samurai Helmet', nota: 'It is folded every May 5, Children’s Day.', pasos: [
    mitad,
    ['Fold down both corners.', 'Bring them to the bottom point. You get a square standing on one corner.'],
    ['Fold up the two front points.', 'All the way to the top corner.'],
    ['Open the horns.', 'Fold each point outward, past the edge.'],
    ['Fold up the first layer.', 'Fold the bottom point, only the front sheet.'],
    ['Shape the visor.', 'Fold the same sheet once more over the edge.'],
    ['Hide the last point.', 'Fold the remaining layer behind. It’s ready to wear.'],
  ] },
  grulla: { nombre: 'Crane', nota: 'A thousand cranes, one wish: that is the promise of the senbazuru.', pasos: [
    mitad, baseCuadrada, petalo,
    ['Turn it over and repeat.', 'The same petal on the back. Now you have the bird base.'],
    ['Narrow the legs in front.', 'Bring the lower edges to the center line.'],
    ['Narrow them behind.', 'Do the same on the other side.'],
    ['Raise the neck and tail.', 'Fold each leg upward, pushing it between the two wings.'],
    cabeza,
    ['Open the wings.', 'Bring one toward you and the other to the back. Pull them gently.'],
  ] },
  pajaro: { nombre: 'Flapping Bird', nota: 'Hold the chest and pull the tail: it flaps its wings.', pasos: [
    mitad, baseCuadrada, petalo,
    ['Turn it over and repeat.', 'The same petal on the back. Now you have the bird base.'],
    ['Raise the neck and tail.', 'Fold each leg outward, between the two wings. Don’t narrow them: that’s how it flaps.'],
    cabeza,
    ['Open the wings.', 'Bring one toward you and the other to the back.'],
  ] },
  rana: { nombre: 'Frog', nota: 'The classic version is inflated by blowing in from below.', pasos: [
    mitad, baseCuadrada, aplasta, petalos, afina,
    ['Pull out the front legs.', 'Fold two points outward, between the layers.'],
    ['Pull out the back legs.', 'The other two, down and outward.'],
    ['Bend the knees.', 'The front ones go up; the back ones go down.'],
  ] },
  lirio: { nombre: 'Lily', nota: 'It grows from the same base as the frog. Curl the petals with a pencil.', pasos: [
    mitad, baseCuadrada, aplasta, petalos, afina,
    ['Give it a half turn.', 'The four points now face up.'],
    ['Open two petals.', 'The front ones, out to the sides.'],
    ['Open the other two.', 'The back ones, just a little.'],
  ] },
};
